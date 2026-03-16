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
  } catch {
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

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`${label} timed out after ${ms / 1000}s`)), ms)
    ),
  ]);
}

export async function purchaseProduct(productId: string): Promise<void> {
  const Purchases = await getPurchases();
  if (!Purchases) throw new Error("Purchases not available");

  const { offerings } = await withTimeout(
    Purchases.getOfferings(),
    15000,
    "getOfferings"
  );
  const current = offerings.current;

  const pkg = current?.availablePackages?.find(
    (p: any) => p.product?.productIdentifier === productId
  );

  if (!pkg) throw new Error("Product not found. Please check your App Store connection and try again.");

  await withTimeout(
    Purchases.purchasePackage({ aPackage: pkg }),
    60000,
    "purchasePackage"
  );
}

export async function restorePurchases(): Promise<void> {
  const Purchases = await getPurchases();
  if (!Purchases) throw new Error("Purchases not available");
  await Purchases.restorePurchases();
}
