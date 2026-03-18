import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";

const RC_API_KEY = import.meta.env.VITE_REVENUECAT_IOS_KEY as string;

const isNative = () =>
  typeof window !== "undefined" && !!(window as any).Capacitor?.isNativePlatform?.();

async function getPurchases(log?: (msg: string) => void) {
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

    const Purchases = mod.Purchases;

    // Verify the plugin is actually registered on the native bridge
    // isConfigured() may not exist in older native plugin versions — treat any response as success
    let bridgeCheck: { isConfigured?: boolean } = {};
    try {
      bridgeCheck = await Promise.race([
        Purchases.isConfigured(),
        new Promise<{ isConfigured: boolean }>((_, reject) =>
          setTimeout(() => reject(new Error("isConfigured timed out")), 5000)
        ),
      ]);
    } catch (e: any) {
      // If method doesn't exist on older native bridge, that's OK — bridge is still responding
      log?.(`isConfigured not available on native bridge: ${e?.message}`);
    }
    log?.(`Plugin bridge responding. isConfigured: ${bridgeCheck?.isConfigured ?? "unknown"}`);

    return Purchases;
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
        const Purchases = await getPurchases();
        if (!Purchases) return;

        const { isConfigured } = await Purchases.isConfigured();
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
  const Purchases = await getPurchases(log);
  if (!Purchases) throw new Error("RevenueCat Purchases module not available on this platform");

  // Configure if not already done — useRevenueCat's useEffect may not have
  // run yet when the user taps Buy, so purchaseProduct must be self-sufficient.
  try {
    const { isConfigured } = await Purchases.isConfigured();
    if (!isConfigured) {
      log?.("Not configured yet — calling configure() now...");
      await Purchases.configure({ apiKey: RC_API_KEY });
      log?.("configure() complete.");
    } else {
      log?.("Already configured.");
    }
  } catch (e: any) {
    // isConfigured() may throw on some bridge versions — attempt configure anyway
    log?.(`isConfigured check threw: ${e?.message} — configuring anyway...`);
    try {
      await Purchases.configure({ apiKey: RC_API_KEY });
      log?.("configure() complete (fallback path).");
    } catch (configErr: any) {
      log?.(`configure() error: ${configErr?.message}`);
    }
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
  const Purchases = await getPurchases();
  if (!Purchases) throw new Error("Purchases not available");
  await Purchases.restorePurchases();
}
