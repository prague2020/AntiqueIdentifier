import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";

const RC_API_KEY = import.meta.env.VITE_REVENUECAT_IOS_KEY as string;

const isNative = () =>
  typeof window !== "undefined" && !!(window as any).Capacitor?.isNativePlatform?.();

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

// Intentional no-op.
// Calling ANY RevenueCat bridge method (logIn, isConfigured, configure, etc.)
// before the SDK is configured crashes the native app.
// All RevenueCat logic is deferred to purchaseProduct() when the user taps Buy.
export function useRevenueCat() {
  const { user } = useAuth();
  useEffect(() => { void user; }, [user?.id]);
}

// Lazily import @revenuecat/purchases-capacitor so registerPlugin('Purchases')
// runs at call-time (not at app startup). Called only when the user taps Buy.
let cachedPurchases: any = null;
async function loadPlugin(log?: (msg: string) => void): Promise<any | null> {
  if (!isNative()) { log?.("Not native"); return null; }
  if (cachedPurchases) { log?.("Plugin already loaded (cached)"); return cachedPurchases; }

  log?.("Importing RevenueCat module...");
  try {
    const mod = await withTimeout(
      import("@revenuecat/purchases-capacitor"),
      15000,
      "module import",
      log
    );
    cachedPurchases = mod.Purchases;
    log?.("Module ready");
    return cachedPurchases;
  } catch (e: any) {
    log?.(`Import failed: ${e?.message}`);
    return null;
  }
}

export async function purchaseProduct(productId: string, log?: (msg: string) => void): Promise<void> {
  log?.(`isNative: ${isNative()}`);
  log?.(`RC_API_KEY present: ${!!RC_API_KEY}`);
  if (!RC_API_KEY) throw new Error("RevenueCat API key not configured");

  const Purchases = await loadPlugin(log);
  if (!Purchases) throw new Error("RevenueCat plugin unavailable — native build required");

  // Single isConfigured() call with timeout
  let configured = false;
  try {
    const r = await withTimeout(Purchases.isConfigured(), 5000, "isConfigured", log);
    configured = r?.isConfigured ?? false;
  } catch (e: any) {
    log?.(`isConfigured: ${e?.message}`);
  }
  log?.(`isConfigured: ${configured}`);

  if (!configured) {
    log?.("Configuring...");
    try {
      await withTimeout(Purchases.configure({ apiKey: RC_API_KEY }), 10000, "configure", log);
      log?.("configure() done");
    } catch (e: any) {
      log?.(`configure() error: ${e?.message}`);
    }
  } else {
    log?.("Already configured");
  }

  log?.(`getProducts: ${productId}`);
  const { products } = await withTimeout(
    Purchases.getProducts({ productIdentifiers: [productId] }),
    15000,
    "getProducts",
    log
  );

  log?.(`Products: ${products?.length ?? 0}`);
  const product = products?.[0];
  if (!product) throw new Error(`Product "${productId}" not found in App Store`);

  log?.(`Found: ${product.productIdentifier}`);
  log?.("Initiating purchase...");
  await withTimeout(Purchases.purchaseStoreProduct({ product }), 60000, "purchaseStoreProduct", log);
  log?.("Purchase complete.");
}

export async function restorePurchases(): Promise<void> {
  const Purchases = await loadPlugin();
  if (!Purchases) throw new Error("Purchases not available");
  await Purchases.restorePurchases();
}
