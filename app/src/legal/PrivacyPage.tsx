import { LegalPage, Section } from './LegalPage'
import { callout, card, cardGrid, cardLabel, cardList, note } from './styles'

export function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lead="Effective for all users of Bluvfi services."
    >
      <Section id="pp-s1" num="01" title="Introduction">
        <p>Bluvfi ("Bluvfi," "we," "us," or "our") is an AI-powered financial assistant that enables users to pay bills, manage subscriptions, and invest — all through a single, gasless on-chain payment flow. We are committed to protecting your privacy and handling your personal information responsibly.</p>
        <p>This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our web application, APIs, AI chat interface, and related services (collectively, the "Service").</p>
        <div className={callout}>
          <p>By accessing or using the Service, you acknowledge that you have read and understood this Privacy Policy and agree to the collection, use, and disclosure of your information as described herein. If you do not agree, please do not use the Service.</p>
        </div>
        <p>This Privacy Policy is designed to comply with the General Data Protection Regulation (GDPR) and other applicable data protection laws in the jurisdictions where we operate.</p>
      </Section>
      <Section id="pp-s2" num="02" title="Information We Collect">
        <h3>2.1 Information You Provide Directly</h3>
        <p>We collect information you voluntarily provide when you:</p>
        <ul>
          <li>Register for an account or authenticate via Privy (email, social login, passkey, or phone)</li>
          <li>Connect or create an embedded crypto wallet</li>
          <li>Initiate a payment, subscription, or investment action</li>
          <li>Contact our support team</li>
          <li>Join our waitlist or subscribe to communications</li>
          <li>Interact with the AI chat interface</li>
        </ul>
        <p>This information may include:</p>
        <ul>
          <li>Email address, phone number, and authentication credentials managed via Privy</li>
          <li>Cryptocurrency wallet addresses (embedded EOA wallets)</li>
          <li>Payment and transaction details (amounts, recipients, timestamps)</li>
          <li>AI chat messages and voice transcriptions</li>
          <li>Preferences and settings within the app</li>
        </ul>
        <h3>2.2 Information Automatically Collected</h3>
        <p>When you use the Service, we automatically collect:</p>
        <ul className={cardList}>
          <li><strong>Device &amp; Browser</strong>IP address, browser type, operating system, and device identifiers.</li>
          <li><strong>Usage Data</strong>Pages viewed, features used, time on page, and AI prompts entered.</li>
          <li><strong>Location Data</strong>General geographic location inferred from IP address.</li>
          <li><strong>Transaction Data</strong>USDC amounts, wallet addresses, timestamps, and Circle Gateway settlement records.</li>
          <li><strong>Voice Data</strong>Audio transcribed by OpenAI Whisper; audio is not stored beyond transcription.</li>
          <li><strong>Cookies</strong>Information via cookies and similar technologies (see Section 9).</li>
        </ul>
        <h3>2.3 Information from Third Parties</h3>
        <p>We may receive information from trusted third-party partners, including:</p>
        <ul>
          <li><strong>Privy</strong> — identity and wallet management, authentication, and embedded EOA creation</li>
          <li><strong>Circle</strong> — USDC payment processing, Arc AppKit records, and Circle Gateway x402 settlements</li>
          <li><strong>OpenAI</strong> — AI chat (GPT-4o mini) and voice transcription (Whisper)</li>
          <li><strong>Vercel</strong> — hosting, analytics, and edge function logs</li>
          <li><strong>Neon / Drizzle ORM</strong> — payment history stored in Postgres</li>
          <li><strong>Alchemy</strong> — blockchain RPC and node infrastructure</li>
        </ul>
      </Section>
      <Section id="pp-s3" num="03" title="How We Use Your Information">
        <h3>3.1 Service Provision and Operations</h3>
        <ul>
          <li>Create and manage your account and embedded wallet</li>
          <li>Process gasless USDC payments, subscriptions, and investment purchases</li>
          <li>Operate the AI financial assistant and process natural language commands</li>
          <li>Display your bill catalog, portfolio, and payment history</li>
          <li>Send transaction confirmations and in-app notifications</li>
        </ul>
        <h3>3.2 Security and Compliance</h3>
        <ul>
          <li>Detect, prevent, and address fraud and unauthorized transactions</li>
          <li>Enforce our Terms of Service and usage policies</li>
          <li>Respond to legal processes and regulatory requirements</li>
          <li>Maintain audit logs for financial transactions</li>
        </ul>
        <h3>3.3 Analytics and Improvement</h3>
        <ul>
          <li>Analyze usage patterns and improve the AI assistant's accuracy</li>
          <li>Conduct research, A/B testing, and feature development</li>
          <li>Monitor service performance and reliability</li>
        </ul>
        <h3>3.4 Communications and Marketing</h3>
        <ul>
          <li>Send product updates, waitlist announcements, and newsletters (with your consent)</li>
          <li>Respond to support inquiries and feedback</li>
          <li>Notify you of new features, billing reminders, or low-balance alerts</li>
        </ul>
      </Section>
      <Section id="pp-s4" num="04" title="Legal Basis for Processing (GDPR)">
        <p>If you are located in the European Economic Area (EEA), our legal basis for processing your personal information is:</p>
        <ul>
          <li><strong>Contract Performance</strong> — Processing necessary to provide the Service you signed up for.</li>
          <li><strong>Legal Obligation</strong> — Processing required to comply with applicable financial and data protection laws.</li>
          <li><strong>Legitimate Interests</strong> — Fraud prevention, service security, analytics, and improving AI performance.</li>
          <li><strong>Consent</strong> — Marketing communications and non-essential cookies, where you have provided explicit consent.</li>
        </ul>
      </Section>
      <Section id="pp-s5" num="05" title="How We Share Your Information">
        <div className={callout}>
          <p><strong>We do not sell your personal information.</strong> We do not share your data with advertisers or data brokers.</p>
        </div>
        <h3>5.1 Service Providers</h3>
        <p>We share data with trusted third-party providers who help operate the Service, including cloud hosting (Vercel), payment infrastructure (Circle, Privy), AI processing (OpenAI), database services (Neon), and analytics tools. All providers are contractually bound to protect your data.</p>
        <h3>5.2 Legal Requirements</h3>
        <p>We may disclose your information when required by law, court orders, law enforcement requests, or regulatory authority demands.</p>
        <h3>5.3 Business Transfers</h3>
        <p>In connection with a merger, acquisition, or asset sale, your information may be transferred to the acquiring entity under the same privacy commitments.</p>
        <h3>5.4 With Your Consent</h3>
        <p>We may share your information for purposes not described here only with your explicit prior consent.</p>
        <h3>5.5 Blockchain Transactions</h3>
        <p>USDC transactions processed through Circle Gateway across our supported mainnet chains are visible on the public blockchain. Wallet addresses and amounts are immutable and cannot be erased once confirmed on-chain.</p>
      </Section>
      <Section id="pp-s6" num="06" title="Data Security">
        <ul>
          <li>Data in transit encrypted with TLS 1.3</li>
          <li>Data at rest encrypted with AES-256</li>
          <li>Privy-managed embedded wallets — private keys never exposed to Bluvfi servers</li>
          <li>Multi-factor authentication (MFA) available for all accounts</li>
          <li>Role-based access controls limiting internal data access</li>
          <li>Regular security reviews and dependency auditing</li>
          <li>Incident response and breach notification procedures</li>
        </ul>
        <div className={note}>
          <p>No method of transmission over the Internet is 100% secure. While we strive to protect your data, we cannot guarantee absolute security. You provide information at your own risk.</p>
        </div>
      </Section>
      <Section id="pp-s7" num="07" title="Data Retention">
        <ul>
          <li><strong>Account Information</strong> — Duration of your account plus 7 years after closure</li>
          <li><strong>Transaction Records</strong> — At least 7 years for financial and tax purposes</li>
          <li><strong>AI Chat Logs</strong> — Up to 90 days, then anonymized or deleted</li>
          <li><strong>Voice Transcriptions</strong> — Deleted immediately after processing; audio not retained</li>
          <li><strong>Marketing Data</strong> — Until you withdraw consent</li>
          <li><strong>Usage &amp; Analytics Data</strong> — Up to 24 months</li>
        </ul>
        <p>After the retention period, we securely delete or anonymize your information.</p>
      </Section>
      <Section id="pp-s8" num="08" title="Your Privacy Rights">
        <h3>8.1 General Rights</h3>
        <ul>
          <li><strong>Access</strong> — Request a copy of the personal information we hold about you</li>
          <li><strong>Correction</strong> — Request correction of inaccurate or incomplete data</li>
          <li><strong>Deletion</strong> — Request deletion of your data (subject to legal retention requirements)</li>
          <li><strong>Portability</strong> — Receive your data in a structured, machine-readable format</li>
          <li><strong>Objection</strong> — Object to processing based on legitimate interests</li>
          <li><strong>Restriction</strong> — Request restriction of processing in certain circumstances</li>
          <li><strong>Withdraw Consent</strong> — Withdraw consent for marketing or non-essential cookies at any time</li>
        </ul>
        <h3>8.2 GDPR Rights (EEA Residents)</h3>
        <p>If you are in the EEA, you have additional rights under GDPR, including the right to lodge a complaint with a supervisory authority in your member state.</p>
        <h3>8.3 Exercising Your Rights</h3>
        <p>To exercise any of your rights, contact us at <a href="mailto:hivepod@bluvfi.xyz">hivepod@bluvfi.xyz</a>. We will respond within 30 days.</p>
      </Section>
      <Section id="pp-s9" num="09" title="Cookies &amp; Tracking Technologies">
        <ul>
          <li><strong>Essential Cookies</strong> — Required for authentication, session management, and core functionality. Cannot be disabled.</li>
          <li><strong>Analytics Cookies</strong> — Understand how users interact with the Service (e.g., Vercel Analytics). You may opt out.</li>
          <li><strong>Preference Cookies</strong> — Store UI preferences. Optional.</li>
        </ul>
        <p>You can control cookies through your browser settings. We do not use advertising or third-party tracker cookies.</p>
      </Section>
      <Section id="pp-s10" num="10" title="International Data Transfers">
        <p>Your information may be transferred to and processed in countries other than your country of residence — including the United States, where many of our service providers (OpenAI, Vercel, Circle) are based.</p>
        <p>When transferring personal information from the EEA, we rely on Standard Contractual Clauses, adequacy decisions, or other legally approved transfer mechanisms.</p>
      </Section>
      <Section id="pp-s11" num="11" title="Children's Privacy">
        <p>The Service is not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have collected data from a child, please contact us at <a href="mailto:hivepod@bluvfi.xyz">hivepod@bluvfi.xyz</a> and we will promptly delete it.</p>
      </Section>
      <Section id="pp-s12" num="12" title="Third-Party Services">
        <p>Bluvfi integrates with third-party platforms not owned or controlled by us. We are not responsible for their privacy practices. Key integrations:</p>
        <ul>
          <li><strong>Privy</strong> — <a href="https://www.privy.io/privacy-policy" target="_blank" rel="noopener noreferrer">privy.io/privacy-policy</a></li>
          <li><strong>Circle / Arc AppKit</strong> — <a href="https://www.circle.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">circle.com/legal/privacy-policy</a></li>
          <li><strong>OpenAI</strong> — <a href="https://openai.com/policies/privacy-policy" target="_blank" rel="noopener noreferrer">openai.com/policies/privacy-policy</a></li>
          <li><strong>Vercel</strong> — <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">vercel.com/legal/privacy-policy</a></li>
        </ul>
      </Section>
      <Section id="pp-s13" num="13" title="Blockchain Transparency">
        <div className={note}>
          <p>Bluvfi is multichain and processes payments across supported mainnet networks. All on-chain transactions — including wallet addresses and USDC transfer amounts — are permanently recorded on a public blockchain and are visible to anyone worldwide. This data cannot be modified or deleted once confirmed. By using Bluvfi's payment features, you accept this inherent transparency.</p>
        </div>
        <p>We do not publish any off-chain personal information (such as your name or email) alongside your wallet address.</p>
      </Section>
      <Section id="pp-s14" num="14" title="Changes to This Privacy Policy">
        <p>We may update this Privacy Policy from time to time. We will notify you of material changes by:</p>
        <ul>
          <li>Posting the updated Policy on this page with a new "Last Updated" date</li>
          <li>Sending an email notification to your registered address</li>
          <li>Displaying a prominent in-app notice</li>
        </ul>
        <p>Your continued use of the Service after the effective date constitutes acceptance of the updated Policy.</p>
      </Section>
      <Section id="pp-s15" num="15" title="Contact Us">
        <p>If you have questions, concerns, or data requests, please reach out:</p>
        <div className={cardGrid}>
          <div className={card}>
            <div className={cardLabel}>Privacy Requests</div>
            <a href="mailto:hivepod@bluvfi.xyz">hivepod@bluvfi.xyz</a>
          </div>
          <div className={card}>
            <div className={cardLabel}>General Support</div>
            <a href="mailto:hivepod@bluvfi.xyz">hivepod@bluvfi.xyz</a>
          </div>
          <div className={card}>
            <div className={cardLabel}>X / Twitter</div>
            <a href="https://x.com/bluvfi" target="_blank" rel="noopener noreferrer">@bluvfi</a>
          </div>
          <div className={card}>
            <div className={cardLabel}>Telegram</div>
            <a href="https://t.me/+KXpDSUAnfg44MTg0" target="_blank" rel="noopener noreferrer">Join our Telegram</a>
          </div>
        </div>
      </Section>
    </LegalPage>
  )
}
