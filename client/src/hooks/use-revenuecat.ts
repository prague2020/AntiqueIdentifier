import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";

const RC_API_KEY = import.meta.env.VITE_REVENUECAT_IOS_KEY as string;

const isNative = () =>
  typeof window !== "undefined" && !!(window as any).Capacitor?.isNativePlatform?.();

// Just loads the JS module. Does NOT touch the native bridge.
// Safe to call at any time, including app startup.
async function loadPurchasesModule(): Promise<any | null> {
  if (!isNative()) return null;
  try {
    const mod = await Promise.race([
      import("@revenuecat/purchases-capacitor"),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Module import timed out after 10s")), 10000)
      ),
    ]);
    return mod.Purchases;
  } catch {
    return null;
  }
}

// Called only when user taps Buy. Checks isConfigured() once (with timeout)
// and configures if needed. Never called twice in the same flow.
async function getReadyPurchases(log?: (msg: string) => void): Promise<{ purchases: any; isConfigured: boolean } | null> {
  if (!isNative()) {
    log?.("Not native");
    return null;
  }
  log?.("Dynamic import starting...");
  const Purchases = await loadPurchasesModule();
  if (!Purchases) {
    log?.("Module load failed");
    return null;
  }
  log?.("Dynamic import complete");

  let configured = false;
  try {
    const result = await Promise.race([
      Purchases.isConfigured(),
      new Promise<{ isConfigured: boolean }>((_, reject) =>
        setTimeout(() => reject(new Error("isConfigured timed out after 5s")), 5000)
      ),
    ]);
    configured = result?.isConfigured ?? false;
  } catch (e: any) {
    log?.(`isConfigured check: ${e?.message}`);
  }
  log?.(`Plugin bridge responding. isConfigured: ${configured}`);
  return { purchases: Purchases, isConfigured: configured };
}

// Called at app startup — only does logIn(), never touches isConfigured().
// The AppDelegate already handles configure(); touching the bridge at startup
// before the WebView is fully ready can crash the app.
export function useRevenueCat() {
  const { user } = useAuth();

  useEffect(() => {
    if (!isNative() || !RC_API_KEY || !user?.id) return;

    (async () => {
      try {
        const Purchases = await loadPurchasesModule();
        if (!Purchases) return;
        await Purchases.logIn({ appUserID: String(user.id) });
      } catch (err) {
        console.error("[RevenueCat] logIn error:", err);
      }
    })();
  }, [user?.id]);
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string, log?: (msg: string) => void): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => {
        log?.(`TIMEOUT: ${label} after ${ms / 1000}s`);
        reject(new Error(`${label} timed out after ${ms / 1000}s`));
      }, ms)
    ),
  ]);
}

export async function purchaseProduct(productId: string, log?: (msg: string) => void): Promise<void> {
  log?.(`isNative: ${isNative()}`);
  log?.(`RC_API_KEY present: ${!!RC_API_KEY}`);

  if (!RC_API_KEY) throw new Error("RevenueCat API key not configured (VITE_REVENUECAT_IOS_KEY missing)");

  log?.("Loading Purchases module...");
  const result = await getReadyPurchases(log);
  if (!result) throw new Error("RevenueCat Purchases module not available on this platform");

  const { purchases: Purchases, isConfigured } = result;

  if (!isConfigured) {
    log?.("Not configured — calling configure() now...");
    try {
      await Purchases.configure({ apiKey: RC_API_KEY });
      log?.("configure() complete.");
    } catch (configErr: any) {
      log?.(`configure() error: ${configErr?.message}`);
    }
  } else {
    log?.("Already configured.");
  }

  log?.(`Fetching product: ${productId}`);
  const { products } = await withTimeout(
    Purchases.getProducts({ productIdentifiers: [productId] }),
    15000,
    "getProducts",
    log
  );

  log?.(`Products returned: ${products?.length ?? 0}`);
  const product = products?.[0];
  if (!product) throw new Error(`Product "${productId}" not found in App Store. Ensure it is approved in App Store Connect.`);

  log?.(`Product found: ${product.productIdentifier} — ${product.localizedTitle}`);
  log?.("Initiating purchase...");

  await withTimeout(
    Purchases.purchaseStoreProduct({ product }),
    60000,
    "purchaseStoreProduct",
    log
  );

  log?.("Purchase complete.");
}

export async function restorePurchases(): Promise<void> {
  const Purchases = await loadPurchasesModule();
  if (!Purchases) throw new Error("Purchases not available");
  await Purchases.restorePurchases();
}
