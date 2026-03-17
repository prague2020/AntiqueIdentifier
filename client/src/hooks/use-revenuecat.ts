import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";

const RC_API_KEY = import.meta.env.VITE_REVENUECAT_IOS_KEY as string;

const isNative = () =>
  typeof window !== "undefined" && !!(window as any).Capacitor?.isNativePlatform?.();

async function getPurchases() {
  if (!isNative()) return null;
  try {
    const mod = await import("@revenuecat/purchases-capacitor");
    return mod.Purchases;
  } catch (e: any) {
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

        await Purchases.configure({ apiKey: RC_API_KEY });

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

  log?.("Loading Purchases module...");
  const Purchases = await getPurchases();
  log?.(`Purchases module: ${Purchases ? "loaded" : "null"}`);
  if (!Purchases) throw new Error("RevenueCat Purchases module not available on this platform");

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
