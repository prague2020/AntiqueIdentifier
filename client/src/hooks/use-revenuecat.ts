import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";

const RC_API_KEY = import.meta.env.VITE_REVENUECAT_IOS_KEY as string;

const isNative = () =>
  typeof window !== "undefined" && !!(window as any).Capacitor?.isNativePlatform?.();

// Returns the Purchases module + isConfigured status from a SINGLE native call.
// Never call isConfigured() again after this — the bridge serializes calls and
// a duplicate check causes an indefinite hang.
async function getPurchases(log?: (msg: string) => void): Promise<{ purchases: any; isConfigured: boolean } | null> {
  if (!isNative()) {
    log?.("getPurchases: not native");
    return null;
  }
  try {
    log?.("Dynamic import starting...");
    const mod = await Promise.race([
      import("@revenuecat/purchases-capacitor"),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Module import timed out after 10s")), 10000)
      ),
    ]);
    log?.("Dynamic import complete");

    const purchases = mod.Purchases;
    let configured = false;

    try {
      const result = await Promise.race([
        purchases.isConfigured(),
        new Promise<{ isConfigured: boolean }>((_, reject) =>
          setTimeout(() => reject(new Error("isConfigured timed out")), 5000)
        ),
      ]);
      configured = result?.isConfigured ?? false;
    } catch (e: any) {
      log?.(`isConfigured check: ${e?.message}`);
    }
    log?.(`Plugin bridge responding. isConfigured: ${configured}`);

    return { purchases, isConfigured: configured };
  } catch (e: any) {
    log?.(`getPurchases error: ${e?.message || String(e)}`);
    return null;
  }
}

export function useRevenueCat() {
  const { user } = useAuth();

  useEffect(() => {
    if (!isNative() || !RC_API_KEY) return;

    (async () => {
      try {
        const result = await getPurchases();
        if (!result) return;
        const { purchases: Purchases, isConfigured } = result;

        if (!isConfigured) {
          await Purchases.configure({ apiKey: RC_API_KEY });
        }

        if (user?.id) {
          await Purchases.logIn({ appUserID: String(user.id) });
        }
      } catch (err) {
        console.error("[RevenueCat] Init error:", err);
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
  const result = await getPurchases(log);
  if (!result) throw new Error("RevenueCat Purchases module not available on this platform");

  const { purchases: Purchases, isConfigured } = result;

  // Use isConfigured from getPurchases() — do NOT call isConfigured() again.
  // A second native bridge call causes an indefinite hang.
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
  const result = await getPurchases();
  if (!result) throw new Error("Purchases not available");
  await result.purchases.restorePurchases();
}
