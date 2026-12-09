import SEO from '../components/seo/SEO'

export default function PrivacyPolicy() {
  return (
    <>
      <SEO title="Privacy Policy" description="PDFToolsFree Privacy Policy – we do not store or upload your files." />
      <div className="max-w-2xl mx-auto prose prose-gray">
        <h1 className="font-display text-4xl font-bold">Privacy Policy</h1>
        <p className="text-gray-400 text-sm">Last updated: January 2025</p>

        <h2>1. Overview</h2>
        <p>
          PDFToolsFree ("we", "us", "our") is committed to protecting your privacy.
          This policy explains what information we collect and how we use it.
        </p>

        <h2>2. File Processing</h2>
        <p>
          <strong>We do not upload, store, or access your files.</strong> All file processing
          (PDF conversion, compression, merging) occurs entirely within your web browser using
          JavaScript. Your files never leave your device and are never transmitted to our servers.
        </p>

        <h2>3. Analytics</h2>
        <p>
          We may use anonymous analytics tools (such as Google Analytics) to understand aggregate
          usage patterns. No personally identifiable information is collected. You can opt out
          using standard browser Do Not Track settings or ad blockers.
        </p>

        <h2>4. Advertising</h2>
        <p>
          This site displays advertisements served by Google AdSense. Google may use cookies to
          serve ads based on your prior visits to this or other websites. You can opt out of
          personalised advertising by visiting
          <a href="https://adssettings.google.com" target="_blank" rel="noreferrer"> Google Ads Settings</a>.
        </p>

        <h2>5. Cookies</h2>
        <p>
          We use only essential cookies required for the site to function. Third-party advertisers
          (Google AdSense) may set their own cookies. Please review Google's privacy policy for
          details on their cookie usage.
        </p>

        <h2>6. Children's Privacy</h2>
        <p>
          Our service is not directed at children under 13 years of age. We do not knowingly
          collect personal information from children.
        </p>

        <h2>7. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Changes will be posted on this page
          with an updated date. Continued use of the site constitutes acceptance of the updated policy.
        </p>

        <h2>8. Contact</h2>
        <p>
          If you have questions about this Privacy Policy, please contact us at
          <strong> hello@pdftoolsfree.com</strong>.
        </p>
      </div>
    </>
  )
}
