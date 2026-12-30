import { LegalPage, Section } from './LegalPage'
import { callout, card, cardGrid, cardLabel, note } from './styles'

const cookieTypes = [
  {
    type: 'Essential Cookies',
    purpose: 'Required for the website and app to function. Includes session tokens, wallet connection state, and security cookies.',
    duration: 'Session / Persistent',
  },
  {
    type: 'Performance Cookies',
    purpose: 'Help us understand how visitors interact with Bluvfi — which features are used, load times, and error rates.',
    duration: 'Up to 12 months',
  },
  {
    type: 'Functionality Cookies',
    purpose: 'Remember your preferences such as language, theme, and previously connected wallet provider.',
    duration: 'Up to 12 months',
  },
  {
    type: 'Analytics Cookies',
    purpose: 'Aggregate, anonymised data on traffic and usage patterns to help us improve the Service.',
    duration: 'Up to 24 months',
  },
  {
    type: 'Session Cookies',
    purpose: 'Temporary cookies that keep you authenticated during a single browsing session.',
    duration: 'Expire on browser close',
  },
  {
    type: 'Persistent Cookies',
    purpose: 'Stored between sessions to preserve login state and settings across visits.',
    duration: 'Until expiry or deletion',
  },
  {
    type: 'First-Party Cookies',
    purpose: 'Set directly by bluvfi.app to power core features.',
    duration: 'Varies',
  },
  {
    type: 'Third-Party Cookies',
    purpose: 'Set by trusted third-party services we use (e.g., Privy for wallet auth, Circle for payments).',
    duration: 'Varies',
  },
]

export function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      lead="How Bluvfi uses cookies and similar tracking technologies."
    >
      <Section id="c1" num="01" title="What Are Cookies?">
        <p>Cookies are small text files that are placed on your computer, smartphone, or other device when you visit Bluvfi. They allow us to recognise your device and remember certain information about your visit — such as your wallet connection preferences, feature settings, and security tokens.</p>
        <p>Similar technologies such as local storage, session storage, and pixel tags may also be used in the same way as cookies. References to "cookies" in this policy include these technologies unless stated otherwise.</p>
        <div className={note}>
          <p>Cookies do not contain personally identifiable information on their own. We only link cookie data to information you have provided us when you create an account or connect a wallet.</p>
        </div>
      </Section>
      <Section id="c2" num="02" title="How We Use Cookies">
        <p>Bluvfi uses cookies for several purposes to make our platform work well and to improve your experience:</p>
        <div className={cardGrid}>
          {[
            {
              title: '🔐 Essential',
              body: 'Necessary for the Service to function. Without these cookies, core features like wallet connection, session authentication, and transaction signing cannot operate.',
            },
            {
              title: '📊 Performance',
              body: 'Help us understand how users interact with the Service — which pages load slowly, where errors occur, and how features are used — so we can improve reliability.',
            },
            {
              title: '⚙️ Functionality',
              body: 'Remember choices you make — such as dark/light mode, preferred wallet provider, or language — to provide a more personalised experience across sessions.',
            },
            {
              title: '📈 Analytics',
              body: 'Aggregate, anonymised data on traffic patterns and feature usage. This helps us make informed product decisions without identifying individual users.',
            },
          ].map(c => (
            <div className={card} key={c.title}>
              <strong>{c.title}</strong>
              <span>{c.body}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="c3" num="03" title="Types of Cookies We Use">
        <p>The table below describes the categories of cookies placed on your device when you use Bluvfi:</p>
        <div className="mt-5 overflow-x-auto rounded-[20px] bg-mist">
          <table>
            <thead>
              <tr>
                {['Cookie Type', 'Purpose', 'Duration'].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cookieTypes.map((row) => (
                <tr key={row.type}>
                  <td>{row.type}</td>
                  <td>{row.purpose}</td>
                  <td>{row.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section id="c4" num="04" title="Managing Cookies">
        <p>Most web browsers allow you to control cookies through their settings. You can typically:</p>
        <ul>
          <li>View what cookies are stored on your device and delete them individually</li>
          <li>Block third-party cookies</li>
          <li>Block cookies from particular sites</li>
          <li>Block all cookies from being set</li>
          <li>Delete all cookies when you close your browser</li>
        </ul>
        <div className={callout}>
          <p><strong>Important:</strong> If you disable or delete essential cookies, parts of Bluvfi may not work correctly. In particular, wallet authentication (via Privy) and USDC payment sessions (via Circle Gateway) rely on secure session cookies to function. Disabling them will require you to re-authenticate on each visit.</p>
        </div>
        <p>You can manage cookies in your browser settings. Below are links for the most common browsers:</p>
        <div className={cardGrid}>
          {[
            { name: 'Google Chrome', url: 'https://support.google.com/chrome/answer/95647' },
            { name: 'Mozilla Firefox', url: 'https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer' },
            { name: 'Safari', url: 'https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac' },
            { name: 'Microsoft Edge', url: 'https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09' },
          ].map(b => (
            <div className={card} key={b.name}>
              <strong>{b.name}</strong>
              <a href={b.url} target="_blank" rel="noopener noreferrer">Cookie settings guide →</a>
            </div>
          ))}
        </div>
        <p>You may also opt out of analytics tracking by adjusting your browser's "Do Not Track" setting, where supported.</p>
      </Section>
      <Section id="c5" num="05" title="Policy Updates">
        <p>We may update this Cookie Policy from time to time as our technology, legal obligations, or the cookies we use change. Any updates will be posted on this page with a revised "Last updated" date at the top.</p>
        <p>We encourage you to review this page periodically. Where changes are material — for example, if we begin using a new category of cookies — we will notify you via the app or email before the change takes effect.</p>
        <div className={note}>
          <p>Continued use of Bluvfi after a Cookie Policy update constitutes your acceptance of the revised policy, consistent with our <a href="/terms">Terms of Service</a>.</p>
        </div>
      </Section>
      <Section id="c6" num="06" title="Contact Us">
        <p>If you have any questions about this Cookie Policy or how we use cookies on the Bluvfi platform, please contact us:</p>
        <div className={cardGrid}>
          {[
            { label: 'Email',              value: 'hivepod@bluvfi.xyz',   href: 'mailto:hivepod@bluvfi.xyz' },
            { label: 'X / Twitter',        value: '@bluvfi',               href: 'https://x.com/bluvfi' },
            { label: 'Telegram Community', value: 'Join our Telegram',     href: 'https://t.me/+KXpDSUAnfg44MTg0' },
          ].map(c => (
            <div className={card} key={c.label}>
              <span className={cardLabel}>{c.label}</span>
              <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{c.value}</a>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[14px]">
          <strong>Operated by:</strong> Hivepod Digital Solutions &nbsp;·&nbsp; <strong>Effective:</strong> September 5, 2026
        </p>
      </Section>
    </LegalPage>
  )
}
