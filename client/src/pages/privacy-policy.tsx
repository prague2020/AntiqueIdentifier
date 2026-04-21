import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center">Privacy Policy</CardTitle>
            <p className="text-center text-muted-foreground">Last updated: April 21, 2026</p>
          </CardHeader>
          <CardContent className="prose dark:prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-semibold mb-3">1. Introduction</h2>
              <p className="text-muted-foreground">
                Welcome to Collector AI ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">2. Information We Collect</h2>
              <p className="text-muted-foreground mb-2">We may collect information about you in various ways, including:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li><strong>Personal Data:</strong> Name, email address, phone number, and billing information when you create an account or make a purchase.</li>
                <li><strong>Images:</strong> Photos you upload for antique identification purposes.</li>
                <li><strong>Usage Data:</strong> Information about how you use our app, including search history and browsing patterns.</li>
                <li><strong>Device Information:</strong> Device type, operating system, and unique device identifiers.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">3. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-2">We use the information we collect to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>Provide and maintain our antique identification services</li>
                <li>Process transactions and send related information</li>
                <li>Send you technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Improve our services and develop new features</li>
                <li>Detect, prevent, and address technical issues or fraud</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">4. AI and Image Processing</h2>
              <p className="text-muted-foreground mb-2">
                Our app uses artificial intelligence to identify and analyze antiques from photos you provide. To deliver accurate identification results, photos you submit may be sent to AI third-party services for processing.
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li><strong>Purpose:</strong> Images are used solely for antique identification and valuation — never for advertising or unrelated purposes.</li>
                <li><strong>No retention by third parties:</strong> AI third-party services that receive your images do not retain them beyond completing the identification request. They provide data protection standards equivalent to or greater than those described in this policy.</li>
                <li><strong>Metti Art retention:</strong> Metti Art may retain anonymized identification data (such as item category and confidence scores, without personally identifying information) to improve the accuracy of future identifications.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">5. Data Sharing</h2>
              <p className="text-muted-foreground mb-2">We may share your information with:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li><strong>AI Third-Party Services:</strong> Photos you submit for identification may be sent to AI third-party services solely for the purpose of antique identification. These services do not retain your images and provide equivalent data protection.</li>
                <li><strong>Service Providers:</strong> Third-party companies that help us operate our services (payment processors, cloud hosting).</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights.</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">6. Data Security</h2>
              <p className="text-muted-foreground">
                We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">7. Your Rights</h2>
              <p className="text-muted-foreground mb-2">Depending on your location, you may have the right to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to or restrict processing of your data</li>
                <li>Data portability</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">8. Children's Privacy</h2>
              <p className="text-muted-foreground">
                Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">9. Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">10. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have questions about this Privacy Policy, please contact us at:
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
