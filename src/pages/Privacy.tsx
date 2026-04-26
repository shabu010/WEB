const Privacy = () => {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-3xl font-bold text-foreground">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

      <div className="mt-8 space-y-6 text-sm text-muted-foreground leading-relaxed">
        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Your Privacy Matters</h2>
          <p>UltraConvert is designed with privacy as a core principle. All file processing happens directly in your web browser using client-side JavaScript. Your files are never uploaded to our servers.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Data Collection</h2>
          <p>We do not collect, store, or transmit any files you process using our tools. No personal data is required to use our services — no accounts, no signups, no tracking.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Cookies</h2>
          <p>We may use minimal cookies for site functionality (such as dark mode preference). We do not use third-party tracking cookies.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Third-Party Services</h2>
          <p>Our website may use basic analytics to understand usage patterns. No personally identifiable information is collected through these services.</p>
        </section>

        <section>
          <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Contact</h2>
          <p>If you have questions about this privacy policy, please contact us at support@ultraconvert.tools.</p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
