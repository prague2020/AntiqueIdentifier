import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { purchaseProduct, restorePurchases } from "@/hooks/use-revenuecat";
import {
  Shield,
  ShieldCheck,
  Sparkles,
  Camera,
  Check,
  Smartphone,
  RotateCcw,
  Loader2,
  X,
} from "lucide-react";

/*
 * ─── CAPACITOR / REVENUECAT SETUP INSTRUCTIONS ───────────────────────────────
 *
 * In your existing Capacitor iOS project, do the following:
 *
 * 1. Install the plugin:
 *      npm install @revenuecat/purchases-capacitor
 *      npx cap sync
 *
 * 2. In Xcode → Signing & Capabilities → add "In-App Purchase" entitlement
 *
 * 3. In your iOS AppDelegate.swift, initialize RevenueCat:
 *      import RevenueCat
 *      Purchases.configure(withAPIKey: "YOUR_REVENUECAT_PUBLIC_API_KEY")
 *
 * 4. Set the RevenueCat app user ID to the logged-in user's ID so the
 *    webhook can match purchases to accounts:
 *      Purchases.shared.logIn(appUserID) { customerInfo, created, error in }
 *
 * 5. In App Store Connect, create a subscription group "Metti Art Plans":
 *      - Product ID: com.mettiart.basic   → $9.99/month  → Basic Identification
 *      - Product ID: com.mettiart.auth    → $18.99/month → Full Authentication
 *
 * 6. In RevenueCat dashboard, add a webhook pointing to:
 *      https://YOUR_REPLIT_DOMAIN/api/webhooks/revenuecat
 *
 * 7. In RevenueCat, create two Offerings packages matching the product IDs above.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const PRODUCT_BASIC = "com.mettiart.basic";
const PRODUCT_AUTH = "com.mettiart.auth";

// Bump this string on every deploy so the debug log confirms which JS version is running
const JS_BUILD = "2026-03-18-v10";

async function getNativeVersion(): Promise<string> {
  try {
    const cap = (window as any).Capacitor;
    if (!cap?.isNativePlatform?.()) return "web";
    // @capacitor/app is not installed; try calling the plugin directly via bridge
    const result = await cap.Plugins?.App?.getInfo?.();
    if (result?.version && result?.build) return `${result.version} (${result.build})`;
    if (result?.version) return result.version;
    return "native";
  } catch {
    return "native";
  }
}

const isNative = () => !!(window as any).Capacitor?.isNativePlatform?.();

const plans = [
  {
    id: PRODUCT_BASIC,
    name: "Basic Identification",
    price: "$9.99",
    period: "/ month",
    icon: Camera,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    features: [
      "AI-powered antique identification",
      "High-accuracy multi-model AI analysis",
      "Price estimation",
      "Save items to your inventory",
      "Listing on the marketplace",
    ],
  },
  {
    id: PRODUCT_AUTH,
    name: "Full Authentication",
    price: "$18.99",
    period: "/ month",
    icon: ShieldCheck,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    badge: "Most Complete",
    features: [
      "Everything in Basic",
      "Full provenance authentication flow",
      "Multi-checkpoint AI verification",
      "Authentication certificate",
      "Priority AI processing",
    ],
  },
];

interface SubscriptionPaywallProps {
  requiredTier?: "basic" | "auth";
}

export function SubscriptionPaywall({ requiredTier = "basic" }: SubscriptionPaywallProps) {
  const { toast } = useToast();
  const [purchasing, setPurchasing] = useState<string | null>(null);
  const [restoring, setRestoring] = useState(false);
  const [debugLogs, setDebugLogs] = useState<string[]>([]);
  const [showDebug, setShowDebug] = useState(false);
  const safetyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const native = isNative();

  const addLog = (msg: string) => {
    const ts = new Date().toLocaleTimeString();
    setDebugLogs(prev => [...prev, `[${ts}] ${msg}`]);
  };

  useEffect(() => {
    if (purchasing) {
      setShowDebug(true);
      safetyTimer.current = setTimeout(() => {
        addLog("SAFETY TIMEOUT: resetting after 35s");
        setPurchasing(null);
      }, 35000);
    } else {
      if (safetyTimer.current) clearTimeout(safetyTimer.current);
    }
    return () => { if (safetyTimer.current) clearTimeout(safetyTimer.current); };
  }, [purchasing]);

  const handlePurchase = async (productId: string) => {
    if (!native) {
      addLog("Not native — cannot purchase");
      return;
    }
    setDebugLogs([]);
    setShowDebug(true);
    try {
      setPurchasing(productId);
      const nativeVer = await getNativeVersion();
      addLog(`JS: ${JS_BUILD} | App: ${nativeVer}`);
      addLog(`Starting purchase: ${productId}`);
      await purchaseProduct(productId, addLog);
      addLog("Invalidating subscription cache...");
      await queryClient.invalidateQueries({ queryKey: ['/api/user/subscription'] });
      addLog("Done. Subscription active.");
      toast({ title: "Subscribed!", description: "Your subscription is now active." });
    } catch (err: any) {
      if (err?.userCancelled) {
        addLog("User cancelled purchase");
        return;
      }
      addLog(`ERROR: ${err?.message || String(err)}`);
      toast({ title: "Purchase failed", description: err?.message || "Please try again.", variant: "destructive" });
    } finally {
      setPurchasing(null);
    }
  };

  const handleRestore = async () => {
    if (!native) return;
    try {
      setRestoring(true);
      await restorePurchases();
      await queryClient.invalidateQueries({ queryKey: ['/api/user/subscription'] });
      toast({ title: "Purchases restored", description: "Your subscription has been restored." });
    } catch (err: any) {
      toast({ title: "Restore failed", description: err?.message || "Please try again.", variant: "destructive" });
    } finally {
      setRestoring(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8" data-testid="subscription-paywall">

      {showDebug && debugLogs.length > 0 && (
        <div className="mb-4 rounded-md bg-black text-green-400 text-xs font-mono p-3 relative">
          <button
            className="absolute top-2 right-2 text-green-400 opacity-60"
            onClick={() => setShowDebug(false)}
          >
            <X className="h-3 w-3" />
          </button>
          <div className="font-bold mb-1 text-green-300">Purchase Debug Log <span className="text-yellow-400 font-normal">[{JS_BUILD}]</span></div>
          {debugLogs.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      )}

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <Sparkles className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Choose Your Plan</h2>
        <p className="text-muted-foreground">
          {requiredTier === "auth"
            ? "Upgrade to Full Authentication to verify provenance and generate certificates."
            : "Subscribe to start identifying antiques with our three-tier AI system."}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isCurrentlyPurchasing = purchasing === plan.id;
          return (
            <div
              key={plan.id}
              className={`relative rounded-md border ${plan.border} ${plan.bg} p-6 flex flex-col`}
              data-testid={`plan-card-${plan.id}`}
            >
              {plan.badge && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                  {plan.badge}
                </Badge>
              )}
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-md ${plan.bg} mb-4`}>
                <Icon className={`h-5 w-5 ${plan.color}`} />
              </div>
              <h3 className="font-semibold text-lg mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="space-y-2 flex-1 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>
              {native ? (
                <Button
                  className="w-full"
                  onClick={() => handlePurchase(plan.id)}
                  disabled={!!purchasing || restoring}
                  data-testid={`button-subscribe-${plan.id}`}
                >
                  {isCurrentlyPurchasing ? (
                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Processing...</>
                  ) : (
                    <>Subscribe {plan.price}/mo</>
                  )}
                </Button>
              ) : (
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground border border-dashed border-border rounded-md py-3">
                  <Smartphone className="h-4 w-4" />
                  Available on the iOS app
                </div>
              )}
            </div>
          );
        })}
      </div>

      {native && (
        <div className="text-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRestore}
            disabled={restoring || !!purchasing}
            className="text-muted-foreground"
            data-testid="button-restore-purchases"
          >
            {restoring ? (
              <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Restoring...</>
            ) : (
              <><RotateCcw className="h-4 w-4 mr-2" /> Restore Purchases</>
            )}
          </Button>
          <p className="text-xs text-muted-foreground mt-2">
            Subscriptions renew automatically. Cancel anytime in your iPhone Settings.
          </p>
        </div>
      )}

      {!native && (
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Shield className="h-4 w-4" />
          Download the Metti Art iOS app to subscribe
        </div>
      )}
    </div>
  );
}
