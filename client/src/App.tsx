import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import { useRevenueCat } from "@/hooks/use-revenuecat";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import AuthPage from "@/pages/auth-page";
import Home from "@/pages/home";
import ImportPage from "@/pages/import";
import InventoryPage from "@/pages/inventory";
import CreateListingPage from "@/pages/create-listing";
import MarketplacePage from "@/pages/marketplace";
import MarketplaceBrowsePage from "@/pages/marketplace-browse";
import WatchlistPage from "@/pages/watchlist";
import ListingDetailPage from "@/pages/listing-detail";
import CheckoutSuccessPage from "@/pages/checkout-success";
import CheckoutCancelPage from "@/pages/checkout-cancel";
import SellerDashboardPage from "@/pages/seller-dashboard";
import MessagesPage from "@/pages/messages";
import ConversationPage from "@/pages/conversation";
import AdminPanel from "@/pages/admin-panel";
import AdminAuthReview from "@/pages/admin-auth-review";
import BecomeAdmin from "@/pages/become-admin";
import SeedDemo from "@/pages/seed-demo";
import PosPage from "@/pages/pos";
import NotificationsPage from "@/pages/notifications";
import SavedSearchesPage from "@/pages/saved-searches";
import AnalyticsDashboardPage from "@/pages/analytics-dashboard";
import CategoryBrowsePage from "@/pages/category-browse";
import BulkUploadPage from "@/pages/bulk-upload";
import AuctionCatalogPage from "@/pages/auction-catalog";
import FractionalMarketplacePage from "@/pages/fractional-marketplace";
import FractionalAssetDetailPage from "@/pages/fractional-asset-detail";
import CatalogPage from "@/pages/catalog";
import EmailOutreachPage from "@/pages/email-outreach";
import PortfolioPage from "@/pages/portfolio";
import SecondaryMarketPage from "@/pages/secondary-market";
import MettitechHoldingsPage from "@/pages/mettitech-holdings";
import ONFAMarketplacePage from "@/pages/onfa-marketplace";
import NFTDetailPage from "@/pages/nft-detail";
import BrandManagementPage from "@/pages/brand-management";
import BrandInstructionsPage from "@/pages/brand-instructions";
import LabelManagementPage from "@/pages/label-management";
import MettiAIPage from "@/pages/metti-ai";
import RoadmapPage from "@/pages/roadmap";
import WhitePaperPage from "@/pages/white-paper";
import ONFAApiDocsPage from "@/pages/onfa-api-docs";
import PrivacyPolicyPage from "@/pages/privacy-policy";
import TermsOfServicePage from "@/pages/terms-of-service";
import BugsPage from "@/pages/bugs";
import WeeklyProgressPage from "@/pages/weekly-progress";
import EventsPage from "@/pages/events";
import EventManagementPage from "@/pages/event-management";
import RealEstateInvestorsPage from "@/pages/real-estate-investors";
import AuthSalesPlanPage from "@/pages/auth-sales-plan";
import BusinessPlanBuilderPage from "@/pages/business-plan-builder";
import AccountSettingsPage from "@/pages/account-settings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/identify" component={Home} />
      <Route path="/holdings" component={MettitechHoldingsPage} />
      <Route path="/mettitech" component={MettitechHoldingsPage} />
      <Route path="/onfa" component={ONFAMarketplacePage} />
      <Route path="/onfa-api-docs" component={ONFAApiDocsPage} />
      <Route path="/onfa/:id" component={NFTDetailPage} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/catalog" component={CatalogPage} />
      <Route path="/auctions" component={AuctionCatalogPage} />
      <Route path="/invest" component={FractionalMarketplacePage} />
      <Route path="/fractional" component={FractionalMarketplacePage} />
      <Route path="/fractional/:id" component={FractionalAssetDetailPage} />
      <Route path="/portfolio" component={PortfolioPage} />
      <Route path="/secondary-market" component={SecondaryMarketPage} />
      <Route path="/marketplace" component={MarketplacePage} />
      <Route path="/marketplace/browse" component={MarketplaceBrowsePage} />
      <Route path="/watchlist" component={WatchlistPage} />
      <Route path="/marketplace/:id" component={ListingDetailPage} />
      <Route path="/import" component={ImportPage} />
      <Route path="/inventory" component={InventoryPage} />
      <Route path="/list/:inventoryId" component={CreateListingPage} />
      <Route path="/seller/dashboard" component={SellerDashboardPage} />
      <Route path="/checkout/success" component={CheckoutSuccessPage} />
      <Route path="/checkout/cancel" component={CheckoutCancelPage} />
      <Route path="/messages" component={MessagesPage} />
      <Route path="/messages/conversation/:partnerId" component={ConversationPage} />
      <Route path="/notifications" component={NotificationsPage} />
      <Route path="/saved-searches" component={SavedSearchesPage} />
      <Route path="/analytics" component={AnalyticsDashboardPage} />
      <Route path="/categories" component={CategoryBrowsePage} />
      <Route path="/bulk-upload" component={BulkUploadPage} />
      <Route path="/admin" component={AdminPanel} />
      <Route path="/admin/auth-review" component={AdminAuthReview} />
      <Route path="/admin/brands" component={BrandManagementPage} />
      <Route path="/admin/brands/instructions" component={BrandInstructionsPage} />
      <Route path="/admin/labels" component={LabelManagementPage} />
      <Route path="/become-admin" component={BecomeAdmin} />
      <Route path="/seed-demo" component={SeedDemo} />
      <Route path="/pos" component={PosPage} />
      <Route path="/email-outreach" component={EmailOutreachPage} />
      <Route path="/metti-ai" component={MettiAIPage} />
      <Route path="/nft-offering" component={MettiAIPage} />
      <Route path="/roadmap" component={RoadmapPage} />
      <Route path="/white-paper" component={WhitePaperPage} />
      <Route path="/privacy" component={PrivacyPolicyPage} />
      <Route path="/privacy-policy" component={PrivacyPolicyPage} />
      <Route path="/terms" component={TermsOfServicePage} />
      <Route path="/terms-of-service" component={TermsOfServicePage} />
      <Route path="/bugs" component={BugsPage} />
      <Route path="/progress" component={WeeklyProgressPage} />
      <Route path="/events" component={EventsPage} />
      <Route path="/event-management" component={EventManagementPage} />
      <Route path="/real-estate" component={RealEstateInvestorsPage} />
      <Route path="/sales-plan" component={AuthSalesPlanPage} />
      <Route path="/business-plan-builder" component={BusinessPlanBuilderPage} />
      <Route path="/account" component={AccountSettingsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function RevenueCatInit() {
  useRevenueCat();
  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RevenueCatInit />
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
