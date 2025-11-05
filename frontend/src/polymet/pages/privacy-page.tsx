import { ShieldCheckIcon } from "lucide-react";

export function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="p-4 bg-primary/10 rounded-full">
            <ShieldCheckIcon className="w-12 h-12 text-primary" />
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold">Privacy Policy</h1>
        <p className="text-lg text-muted-foreground">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>

      {/* Privacy Content */}
      <div className="bg-card border border-border rounded-lg p-8 space-y-6">
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">
            Data Collection and Storage
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            ImageUpscaler does not collect, store, or transmit any of your
            personal data or images. All image processing occurs locally on your
            device within your web browser. We do not have access to the images
            you upload or process.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Local Processing</h2>
          <p className="text-muted-foreground leading-relaxed">
            Our service operates entirely within your browser using client-side
            processing. Your images never leave your device and are not uploaded
            to any server. Once you close or refresh the browser, all processed
            images are removed from memory.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">User Responsibility</h2>
          <p className="text-muted-foreground leading-relaxed">
            You are solely responsible for the content you choose to process
            using ImageUpscaler. We are not responsible for any images you
            create, modify, or distribute using our service. You must ensure
            that you have the necessary rights and permissions for any images
            you process.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Limitation of Liability</h2>
          <p className="text-muted-foreground leading-relaxed">
            ImageUpscaler is provided "as is" without any warranties, express or
            implied. We are not liable for any damages, losses, or issues
            arising from your use of the service, including but not limited to
            data loss, quality of processed images, or any consequences of using
            the upscaled images.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">
            Copyright and Intellectual Property
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            You retain all rights to your original images and any processed
            versions. However, you are responsible for ensuring that your use of
            the service and any resulting images complies with applicable
            copyright laws and does not infringe on the rights of others.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Third-Party Services</h2>
          <p className="text-muted-foreground leading-relaxed">
            ImageUpscaler may use third-party services for payment processing
            and analytics. These services have their own privacy policies and
            terms of service. We recommend reviewing their policies if you
            choose to use paid features.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Changes to This Policy</h2>
          <p className="text-muted-foreground leading-relaxed">
            We reserve the right to update this privacy policy at any time. Any
            changes will be reflected on this page with an updated date. Your
            continued use of ImageUpscaler after any changes constitutes
            acceptance of the updated policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have any questions or concerns about this privacy policy,
            please contact us through the support channels provided in the
            footer.
          </p>
        </section>
      </div>

      {/* Notice Box */}
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
          <ShieldCheckIcon className="w-5 h-5 text-primary" />
          Your Privacy is Our Priority
        </h3>
        <p className="text-muted-foreground">
          We believe in complete transparency. Your images are processed locally
          on your device, and we have no access to them. Your privacy and
          security are guaranteed by design.
        </p>
      </div>
    </div>
  );
}
