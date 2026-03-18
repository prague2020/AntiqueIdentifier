import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";

const RC_API_KEY = import.meta.env.VITE_REVENUECAT_IOS_KEY as string;

const isNative = () =>
  typeof window !== "undefined" && !!(window as any).Capacitor?.isNativePlatform?.();

// Access the RevenueCat Capacitor plugin directly from the native bridge.
// registerPlugin('Purchases') in @revenuecat/purchases-capacitor puts the plugin
// at window.Capacitor.Plugins.Purchases — no dynamic import needed.
function getPlugin(log?: (msg: string) => void): any | null {
  if (!isNative()) {
    log?.("Not native — skipping");
    return null;
  }
  const plugin = (window as any).Capacitor?.Plugins?.Purchases;
  if (!plugin) {
    log?.("Purchases plugin not found on native bridge");
    return null;
  }
  log?.("Plugin found on native bridge");
  return plugin;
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

// Called at app startup — logs the user into RevenueCat if signed in.
// AppDelegate already handles Purchases.configure(), so we just call logIn().
export function useRevenueCat() {
  const { user } = useAuth();

  useEffect(() => {
    if (!isNative() || !RC_API_KEY || !user?.id) return;

    (async () => {
      try {
        const plugin = getPlugin();
        if (!plugin) return;
        await plugin.logIn({ appUserID: String(user.id) });
      } catch (err) {
        console.error("[RevenueCat] logIn error:", err);
      }
    })();
  }, [user?.id]);
}

export async function purchaseProduct(productId: string, log?: (msg: string) => void): Promise<void> {
  log?.(`isNative: ${isNative()}`);
  log?.(`RC_API_KEY present: ${!!RC_API_KEY}`);

  if (!RC_API_KEY) throw new Error("RevenueCat API key not configured");

  const plugin = getPlugin(log);
  if (!plugin) throw new Error("RevenueCat plugin not available — native build required");

  // Check if already configured (single call, with timeout)
  let configured = false;
  try {
    const result = await withTimeout(
      plugin.isConfigured(),
      5000,
      "isConfigured",
      log
    );
    configured = result?.isConfigured ?? false;
  } catch (e: any) {
    log?.(`isConfigured check: ${e?.message}`);
  }
  log?.(`isConfigured: ${configured}`);

  if (!configured) {
    log?.("Configuring RevenueCat...");
    try {
      await withTimeout(plugin.configure({ apiKey: RC_API_KEY }), 10000, "configure", log);
      log?.("configure() done");
    } catch (e: any) {
      log?.(`configure() error: ${e?.message}`);
    }
  } else {
    log?.("Already configured — skipping configure()");
  }

  log?.(`Fetching product: ${productId}`);
  const { products } = await withTimeout(
    plugin.getProducts({ productIdentifiers: [productId] }),
    15000,
    "getProducts",
    log
  );

  log?.(`Products returned: ${products?.length ?? 0}`);
  const product = products?.[0];
  if (!product) throw new Error(`Product "${productId}" not found in App Store`);

  log?.(`Found: ${product.productIdentifier} — ${product.localizedTitle}`);
  log?.("Initiating purchase...");

  await withTimeout(
    plugin.purchaseStoreProduct({ product }),
    60000,
    "purchaseStoreProduct",
    log
  );

  log?.("Purchase complete.");
}

export async function restorePurchases(): Promise<void> {
  const plugin = getPlugin();
  if (!plugin) throw new Error("Purchases not available");
  await plugin.restorePurchases();
}
