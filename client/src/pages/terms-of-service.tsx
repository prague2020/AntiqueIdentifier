import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center">Terms of Service</CardTitle>
            <p className="text-center text-muted-foreground">Last updated: January 28, 2026</p>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing or using the Antique Identifier Store application ("App") and related services, you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">2. Description of Service</h2>
              <p className="text-muted-foreground">
                Antique Identifier Store provides AI-powered antique identification, valuation estimation, and marketplace services. Our services include image analysis, price estimation, inventory management, and a platform for buying and selling antiques and collectibles.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">3. User Accounts</h2>
              <p className="text-muted-foreground mb-2">By creating an account, you agree to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Accept responsibility for all activities under your account</li>
                <li>Notify us immediately of any unauthorized access</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">4. AI Identification Services</h2>
              <p className="text-muted-foreground">
                Our AI identification and valuation services are provided for informational purposes only. While we strive for accuracy, we do not guarantee the correctness of identifications or valuations. Users should seek professional appraisal for high-value items or authentication purposes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">5. Marketplace Terms</h2>
              <p className="text-muted-foreground mb-2">When using our marketplace:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>Sellers are responsible for accurate item descriptions and authenticity</li>
                <li>Buyers agree to pay for purchased items promptly</li>
                <li>All transactions are subject to our commission fees</li>
                <li>We reserve the right to remove listings that violate our policies</li>
                <li>Disputes should be reported to us within 7 days of transaction</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">6. Prohibited Activities</h2>
              <p className="text-muted-foreground mb-2">Users may not:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>List counterfeit, stolen, or illegally obtained items</li>
                <li>Misrepresent the condition, age, or provenance of items</li>
                <li>Engage in fraudulent transactions or price manipulation</li>
                <li>Harass, abuse, or harm other users</li>
                <li>Use automated systems to scrape or collect data</li>
                <li>Violate any applicable laws or regulations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">7. Intellectual Property</h2>
              <p className="text-muted-foreground">
                All content, features, and functionality of the App are owned by Metti Group and are protected by copyright, trademark, and other intellectual property laws. You retain ownership of content you upload but grant us a license to use it for providing our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">8. Payment and Fees</h2>
              <p className="text-muted-foreground">
                Marketplace transactions are subject to commission fees as displayed at the time of listing. Payment processing is handled by secure third-party providers. All fees are non-refundable unless otherwise stated.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">9. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                To the maximum extent permitted by law, Metti Group shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the App. Our total liability shall not exceed the amount you paid us in the past 12 months.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">10. Disclaimer of Warranties</h2>
              <p className="text-muted-foreground">
                The App is provided "as is" without warranties of any kind. We do not warrant that the service will be uninterrupted, error-free, or that AI identifications will be accurate. Users rely on our services at their own risk.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">11. Termination</h2>
              <p className="text-muted-foreground">
                We may terminate or suspend your account at any time for violations of these Terms. Upon termination, your right to use the App will cease immediately. Provisions that should survive termination will remain in effect.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">12. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify these Terms at any time. We will notify users of significant changes via email or in-app notification. Continued use of the App after changes constitutes acceptance of the new Terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">13. Governing Law</h2>
              <p className="text-muted-foreground">
                These Terms shall be governed by and construed in accordance with the laws of Hong Kong, without regard to conflict of law principles.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">14. Contact Information</h2>
              <p className="text-muted-foreground">
                For questions about these Terms, please contact us at:
              </p>
              <p className="text-muted-foreground mt-2">
                <strong>Email:</strong> metti@mettigroup.com<br />
                <strong>Website:</strong> mettiart.live
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
