import { LegalPage, Section } from './LegalPage'
import { callout, card, cardGrid, cardLabel, note } from './styles'

export function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      lead="Please read these terms carefully before using Bluvfi."
    >
      <Section id="t1" num="01" title="Acceptance of Terms">
        <p>By accessing or using Bluvfi's website, web application, APIs, AI chat interface, or any related services (collectively, the "Service"), you agree to be bound by these Terms of Service ("Terms") and our <a href="/privacy">Privacy Policy</a>.</p>
        <div className={callout}>
          <p><strong>If you do not agree to these Terms, you must not access or use the Service.</strong> Your continued use of the Service following any update to these Terms constitutes your acceptance of the revised Terms.</p>
        </div>
        <p>These Terms constitute a legally binding agreement between you ("User," "you," or "your") and Bluvfi ("Bluvfi," "we," "us," or "our"), operated under Hivepod Digital Solutions.</p>
      </Section>
      <Section id="t2" num="02" title="Description of Service">
        <p>Bluvfi is a mobile-first AI financial assistant that enables users to:</p>
        <ul>
          <li>Pay bills and manage subscriptions (streaming, utilities, internet, cable)</li>
          <li>Buy and track investments (stocks, ETFs, pre-IPO opportunities)</li>
          <li>Send and receive USDC via gasless on-chain payments powered by Circle Arc AppKit and Circle Gateway x402</li>
          <li>Interact with an AI assistant (GPT-4o mini) using text or voice (OpenAI Whisper) to queue, confirm, and settle financial actions</li>
          <li>Manage an embedded cryptocurrency wallet provided by Privy</li>
        </ul>
        <div className={note}>
          <p>Bluvfi is currently in <strong>demo/beta</strong>. Features, limits, and supported assets may change. Real-money transactions on mainnet are subject to additional terms.</p>
        </div>
        <p>Bluvfi does not act as a bank, broker-dealer, investment adviser, or money transmitter. We are a technology platform that facilitates actions you explicitly confirm. Regulated activities are performed by licensed third-party providers. See our <a href="/aml#a12">AML Policy</a> for licensing, custody, and fund flow details.</p>
      </Section>
      <Section id="t3" num="03" title="Eligibility">
        <p>To use the Service you must:</p>
        <ul>
          <li>Be at least 18 years of age (or the age of legal majority in your jurisdiction)</li>
          <li>Have the legal capacity to enter into a binding agreement</li>
          <li>Not be located in, or a resident or national of, any country subject to applicable sanctions or trade restrictions</li>
          <li>Not be a person barred from using financial technology services under applicable law</li>
        </ul>
        <p>By using the Service, you represent and warrant that you meet all eligibility requirements. We reserve the right to refuse access to anyone who does not meet these criteria.</p>
      </Section>
      <Section id="t4" num="04" title="User Accounts">
        <h3>4.1 Account Creation</h3>
        <p>Accounts are created and managed via <strong>Privy</strong>, which supports authentication by email, social login (Google), passkey, or phone number. By signing up, you agree to Privy's own terms and privacy policy in addition to ours.</p>
        <h3>4.2 Embedded Wallets</h3>
        <p>Privy creates a non-custodial embedded EOA (Externally Owned Account) wallet on your behalf. Bluvfi never has custody of, or access to, your private keys. You are solely responsible for the security of your authentication credentials.</p>
        <h3>4.3 Account Responsibility</h3>
        <ul>
          <li>You are responsible for all activity that occurs under your account</li>
          <li>You must notify us immediately of any unauthorized access at <a href="mailto:hivepod@bluvfi.xyz">hivepod@bluvfi.xyz</a></li>
          <li>You may not share your account with or transfer it to any other person</li>
          <li>You may not create multiple accounts to circumvent any limitation or restriction</li>
        </ul>
        <h3>4.4 Account Accuracy</h3>
        <p>You agree to provide accurate, current, and complete information during registration and to keep this information up to date.</p>
      </Section>
      <Section id="t5" num="05" title="Acceptable Use">
        <h3>5.1 Permitted Use</h3>
        <p>You may use the Service solely for lawful personal financial management purposes in accordance with these Terms.</p>
        <h3>5.2 Prohibited Activities</h3>
        <p>You agree not to:</p>
        <ul>
          <li>Use the Service for any unlawful, fraudulent, or unauthorized purpose</li>
          <li>Attempt to launder money, fund terrorism, or engage in any activity that violates AML/CFT laws</li>
          <li>Reverse-engineer, decompile, or attempt to extract source code from the Service</li>
          <li>Introduce viruses, malware, or other malicious code into the Service</li>
          <li>Use automated scripts, bots, or scraping tools against the Service without prior written consent</li>
          <li>Impersonate any person or entity or misrepresent your affiliation with any person or entity</li>
          <li>Attempt to gain unauthorized access to any part of the Service or its related systems</li>
          <li>Use the AI assistant to generate content that is illegal, hateful, or harmful</li>
          <li>Circumvent any technical measures we use to limit access to the Service</li>
        </ul>
        <p>Violation of these provisions may result in immediate account termination and, where appropriate, referral to law enforcement.</p>
      </Section>
      <Section id="t6" num="06" title="Payments &amp; Transactions">
        <h3>6.1 Payment Infrastructure</h3>
        <p>All payments are processed using <strong>Circle Arc AppKit</strong> across our supported mainnet chains. Bluvfi is chain-agnostic — transactions use USDC as the payment currency and are settled via <strong>Circle Gateway x402 nanopayments</strong>. Gas fees are sponsored — you only need USDC.</p>
        <h3>6.2 Transaction Finality</h3>
        <div className={callout}>
          <p><strong>Blockchain transactions are irreversible.</strong> Once a payment is confirmed on-chain, it cannot be cancelled, reversed, or refunded by Bluvfi. You are solely responsible for verifying all transaction details before confirming any action.</p>
        </div>
        <h3>6.3 User Confirmation</h3>
        <p>Every payment — whether initiated via the UI or through the AI assistant — requires your explicit confirmation before execution. Bluvfi will never execute a payment without presenting you with a confirmation step first.</p>
        <h3>6.4 Supported Assets</h3>
        <p>Bluvfi currently supports USDC on Base mainnet. Supported assets, chains, and networks may change as the platform evolves. We are not responsible for losses arising from unsupported asset transfers.</p>
        <h3>6.5 Fees</h3>
        <p>Bluvfi may charge platform fees on certain transactions. Any applicable fees will be disclosed at the time of the transaction. We reserve the right to introduce or modify fees with notice to users.</p>
        <h3>6.6 Third-Party Payment Providers</h3>
        <p>Payment processing is subject to Circle's and Privy's terms and conditions. Bluvfi is not liable for failures, delays, or errors attributable to these third-party services.</p>
      </Section>
      <Section id="t7" num="07" title="AI Features">
        <h3>7.1 AI Assistant</h3>
        <p>The Bluvfi AI assistant is powered by <strong>OpenAI GPT-4o mini</strong> and can list bills, queue payments, suggest investments, check balances, and respond to natural language commands. All actions suggested by the AI still require your explicit confirmation before execution.</p>
        <h3>7.2 Voice Input</h3>
        <p>Voice commands are transcribed using <strong>OpenAI Whisper</strong>. Audio is processed in real time and is not stored beyond the duration of transcription. By using voice input, you consent to audio processing by OpenAI in accordance with their privacy policy.</p>
        <h3>7.3 AI Limitations</h3>
        <div className={note}>
          <p>The AI assistant may produce inaccurate, incomplete, or outdated information. <strong>Nothing the AI assistant says constitutes financial, investment, tax, or legal advice.</strong> You should consult a qualified professional before making financial decisions. Bluvfi is not liable for any losses resulting from reliance on AI-generated content.</p>
        </div>
        <h3>7.4 AI Usage Data</h3>
        <p>Chat messages and voice transcriptions may be used to improve the Service, subject to our <a href="/privacy">Privacy Policy</a>. You must not input personal data of third parties, confidential information, or sensitive financial credentials into the AI chat.</p>
      </Section>
      <Section id="t8" num="08" title="Intellectual Property">
        <h3>8.1 Bluvfi's Property</h3>
        <p>The Service, including all software, code, design, text, graphics, logos, and AI models (excluding third-party components), is owned by or licensed to Bluvfi and is protected by applicable intellectual property laws. You may not copy, modify, distribute, or create derivative works without our express written permission.</p>
        <h3>8.2 Your Content</h3>
        <p>You retain ownership of any content you submit to the Service (such as AI prompts or uploaded data). By submitting content, you grant Bluvfi a non-exclusive, worldwide, royalty-free licence to use, process, and store that content solely to provide and improve the Service.</p>
        <h3>8.3 Feedback</h3>
        <p>If you provide suggestions, feedback, or ideas about the Service, you grant Bluvfi an irrevocable, royalty-free licence to use that feedback for any purpose without obligation or compensation to you.</p>
      </Section>
      <Section id="t9" num="09" title="Risk Disclosure">
        <div className={callout}>
          <p><strong>Cryptocurrency and digital asset activities involve substantial risk.</strong> You should not use funds you cannot afford to lose.</p>
        </div>
        <p>Specific risks include but are not limited to:</p>
        <div className={cardGrid}>
          {[
            { title: 'Market Volatility', body: 'Cryptocurrency and asset prices are highly volatile and can change dramatically in a short time.' },
            { title: 'Smart Contract Risk', body: 'Smart contracts may contain bugs or vulnerabilities that could result in loss of funds.' },
            { title: 'Regulatory Risk', body: 'Laws governing crypto assets vary by jurisdiction and may change, affecting the availability or legality of the Service.' },
            { title: 'Network Risk', body: 'Blockchain networks may experience congestion, forks, or downtime that affect transaction processing.' },
            { title: 'Wallet Security', body: 'Loss of access to your authentication credentials may result in permanent loss of access to your wallet and funds.' },
            { title: 'Third-Party Risk', body: 'Failures by Circle, Privy, OpenAI, or other service providers may impact the availability or functionality of Bluvfi.' },
          ].map(c => (
            <div className={card} key={c.title}>
              <strong>{c.title}</strong>
              <span>{c.body}</span>
            </div>
          ))}
        </div>
        <p>By using the Service, you acknowledge and accept all such risks. Bluvfi is not responsible for any losses you incur as a result of these risks.</p>
      </Section>
      <Section id="t10" num="10" title="Disclaimers">
        <div className={note}>
          <p>THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.</p>
        </div>
        <p>Bluvfi does not warrant that:</p>
        <ul>
          <li>The Service will be uninterrupted, error-free, or secure at all times</li>
          <li>Any information provided by the AI assistant is accurate, complete, or current</li>
          <li>Defects in the Service will be corrected within any particular timeframe</li>
          <li>The Service or its servers are free of viruses or other harmful components</li>
        </ul>
        <p>Nothing in the Service constitutes financial advice, investment advice, trading advice, or any other sort of advice. You should conduct your own due diligence before making any financial decisions.</p>
      </Section>
      <Section id="t11" num="11" title="Limitation of Liability">
        <p>To the maximum extent permitted by applicable law, Bluvfi and its officers, directors, employees, and affiliates shall not be liable for any:</p>
        <ul>
          <li>Indirect, incidental, special, consequential, or punitive damages</li>
          <li>Loss of profits, revenue, data, or goodwill</li>
          <li>Cost of substitute goods or services</li>
          <li>Damages arising from unauthorised access to or alteration of your transmissions or data</li>
          <li>Losses arising from blockchain transactions, including irreversible payments</li>
        </ul>
        <p>In no event shall Bluvfi's total liability to you for all claims exceed the greater of (a) the amount you paid to Bluvfi in the 12 months preceding the claim, or (b) USD $100.</p>
        <p>Some jurisdictions do not allow certain exclusions or limitations of liability, so the above may not fully apply to you.</p>
      </Section>
      <Section id="t12" num="12" title="Indemnification">
        <p>You agree to indemnify, defend, and hold harmless Bluvfi and its officers, directors, employees, contractors, and affiliates from and against any claims, liabilities, damages, losses, and expenses (including reasonable legal fees) arising out of or in connection with:</p>
        <ul>
          <li>Your use of or access to the Service</li>
          <li>Your violation of these Terms</li>
          <li>Your violation of any third-party rights, including intellectual property or privacy rights</li>
          <li>Any content you submit to or through the Service</li>
          <li>Your violation of any applicable law or regulation</li>
        </ul>
      </Section>
      <Section id="t13" num="13" title="Privacy">
        <p>Your use of the Service is also governed by our <a href="/privacy">Privacy Policy</a>, which is incorporated into these Terms by reference. By using the Service, you consent to the collection, use, and disclosure of your information as described in the Privacy Policy.</p>
      </Section>
      <Section id="t14" num="14" title="Termination">
        <h3>14.1 Termination by You</h3>
        <p>You may stop using the Service at any time. To request deletion of your account and associated data, contact <a href="mailto:hivepod@bluvfi.xyz">hivepod@bluvfi.xyz</a>.</p>
        <h3>14.2 Termination by Bluvfi</h3>
        <p>We may suspend or terminate your access to the Service at any time, with or without notice, for any reason including but not limited to:</p>
        <ul>
          <li>Breach of these Terms</li>
          <li>Suspected fraudulent, abusive, or illegal activity</li>
          <li>Extended inactivity</li>
          <li>Discontinuation of the Service</li>
        </ul>
        <h3>14.3 Effect of Termination</h3>
        <p>Upon termination, your right to use the Service ceases immediately. Provisions of these Terms that by their nature should survive termination — including Intellectual Property, Risk Disclosure, Disclaimers, Limitation of Liability, and Indemnification — shall survive.</p>
      </Section>
      <Section id="t15" num="15" title="Governing Law">
        <p>These Terms shall be governed by and construed in accordance with applicable laws, without regard to conflict of law principles. Any disputes arising under these Terms shall be resolved through binding arbitration or in a court of competent jurisdiction, as determined by Bluvfi in its sole discretion.</p>
        <p>Nothing in these Terms limits your rights as a consumer under mandatory consumer protection laws in your jurisdiction.</p>
      </Section>
      <Section id="t16" num="16" title="Changes to Terms">
        <p>We reserve the right to update these Terms at any time. We will notify you of material changes by:</p>
        <ul>
          <li>Posting the updated Terms on this page with a new "Last Updated" date</li>
          <li>Sending an email notification to your registered address</li>
          <li>Displaying a prominent in-app notice</li>
        </ul>
        <p>Your continued use of the Service after the effective date of updated Terms constitutes your acceptance of the changes. If you do not agree to the updated Terms, you must stop using the Service.</p>
      </Section>
      <Section id="t17" num="17" title="Contact Us">
        <p>For questions about these Terms, to report a violation, or to request account deletion, reach out to us:</p>
        <div className={cardGrid}>
          {[
            { label: 'Legal & Terms',      value: 'hivepod@bluvfi.xyz',   href: 'mailto:hivepod@bluvfi.xyz' },
            { label: 'General Support',    value: 'hivepod@bluvfi.xyz', href: 'mailto:hivepod@bluvfi.xyz' },
            { label: 'Follow Us on X',     value: '@bluvfi',            href: 'https://x.com/bluvfi' },
            { label: 'Telegram Community', value: 'Join our Telegram',  href: 'https://t.me/+KXpDSUAnfg44MTg0' },
          ].map(c => (
            <div className={card} key={c.label}>
              <span className={cardLabel}>{c.label}</span>
              <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{c.value}</a>
            </div>
          ))}
        </div>
      </Section>
    </LegalPage>
  )
}
