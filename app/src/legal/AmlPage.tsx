import { LegalPage, Section } from './LegalPage'
import { callout, card, cardGrid, cardLabel, note } from './styles'

const nonServicedCountries = [
  'Afghanistan', 'Belarus', 'Cuba',
  'Iran', 'Iraq', 'Libya',
  'Myanmar (Burma)', 'North Korea', 'Russia',
  'Somalia', 'South Sudan', 'Sudan', 'Syria',
  'Venezuela', 'Yemen',
  'Crimea (Region)', 'Donbas Regions (DNR/LNR)',
]

export function AmlPage() {
  return (
    <LegalPage
      title="AML Policy"
      lead="Anti-Money Laundering &amp; Counter-Terrorism Financing Policy."
      intro="Bluvfi, operated under Hivepod Digital Solutions, is committed to maintaining effective crime prevention and detection measures to assist law enforcement agencies in combating financial crime. We have adopted a strict set of policies and procedures to fulfil our legal obligations under international anti-money laundering (AML) and anti-terrorism financing (CTF) legislation."
    >
      <Section id="a0" num="BG" title="Background Information">
        <p>Money laundering is a process by which money and property obtained as a result of criminal activity are disguised as coming from a legitimate source. In essence, it is a process in which "dirty money" turns into "clean money" whose criminal origin is difficult to trace.</p>
        <p>There are three recognised stages in the money laundering process:</p>
        <div className={cardGrid}>
          {[
            { title: 'Placement', body: 'Involves the placement of proceeds from crime into the financial system.' },
            { title: 'Layering', body: 'Involves the transformation of criminal proceeds through complex layers of financial transactions to hide their source and ownership.' },
            { title: 'Integration', body: 'Involves the return of laundered income to the economy to create an appearance of legitimacy.' },
          ].map(c => (
            <div className={card} key={c.title}>
              <strong>{c.title}</strong>
              <span>{c.body}</span>
            </div>
          ))}
        </div>
        <p>Predicate offences include tax evasion, drug trafficking, bribery, fraud, forgery, murder, robbery, counterfeiting, securities manipulation, and copyright infringement, among others.</p>
        <div className={note}>
          <p><strong>Terrorist Financing</strong> occurs when you knowingly collect or provide property — such as funds — directly or indirectly to terrorists. Many techniques used in money laundering are also used in terrorist financing, including concealing the channelling of funds and the use of third parties.</p>
        </div>
      </Section>
      <Section id="a1" num="01" title="Main Objectives">
        <p>Bluvfi's AML programme is designed to ensure that:</p>
        <ul>
          <li>Users' identities are satisfactorily verified in accordance with our risk-based approach before Bluvfi does business with them</li>
          <li>Bluvfi knows its users and understands their reasons for using the Service, both at onboarding and throughout the relationship</li>
          <li>All team members are trained and aware of both their personal legal obligations and Bluvfi's legal obligations</li>
          <li>Team members are trained to be vigilant for activities where there are reasonable grounds for suspicion that money laundering or terrorist financing could be taking place, and to report to the Compliance Officer</li>
          <li>Sufficient records are kept for the required period</li>
          <li>Appropriate procedures are established, maintained, and implemented to achieve these objectives</li>
        </ul>
      </Section>
      <Section id="a2" num="02" title="General Principles">

        <h3>Anti-Money Laundering Policy</h3>
        <p>Bluvfi has implemented policies, procedures, and controls designed to prevent criminals from using our platform to launder the proceeds of crime. These policies and procedures are tailored to the risk posed by individual users and transaction types.</p>

        <h3>Customer Due Diligence (CDD)</h3>
        <p>Bluvfi has established customer due diligence procedures to identify users of its services and, in respect of higher-risk users, the primary beneficial owners and origin of funds. The CDD policy is designed to fulfil the following objectives:</p>
        <ul>
          <li>Identification and verification of the applicant for the Service</li>
          <li>Identification and verification of the beneficial owner, where applicable</li>
          <li>Identification and verification when the applicant does not act as principal</li>
          <li>Obtaining information on the purpose and intended nature of the business relationship</li>
          <li>Conducting ongoing monitoring of the business relationship</li>
          <li>Establishing the source of wealth and source of funds</li>
          <li>Setting up a user acceptance policy and ensuring that applicants meet the requirements</li>
        </ul>
        <div className={callout}>
          <p>Bluvfi is strictly prohibited from keeping anonymous accounts or accounts in fictitious names.</p>
        </div>

        <h3>Suspicious Transactions</h3>
        <p>Unexplained or anomalous transactions or activities suspected to be related to criminal activity must be reported immediately in writing to the Compliance Officer, who will determine whether the suspicion should be escalated to Law Enforcement.</p>

        <h3>Training</h3>
        <p>All personnel are informed of their individual and collective AML responsibilities. Personnel receive training to understand the vulnerabilities of Bluvfi's business and to recognise and report suspicious activities.</p>

        <h3>Record-Keeping</h3>
        <p>Bluvfi keeps records of training completion. We retain all records confirming the identity of our users for at least 7 years after the end of the business relationship, and all internal reports of suspicion made to the Compliance Officer.</p>
      </Section>
      <Section id="a3" num="03" title="Our Responsibilities">
        <p>As a cryptocurrency-adjacent financial technology platform, Bluvfi is committed to meeting the following obligations under applicable international law:</p>
        <ul>
          <li>Develop and maintain a programme to ensure compliance with reporting, record-keeping, and user identification requirements</li>
          <li>Comply with user identification rules and maintain specific records for specific transactions</li>
          <li>Report suspicious transactions, large unusual transactions, and information related to terrorist property to appropriate authorities</li>
          <li>Cooperate fully with regulatory bodies and law enforcement when required by law</li>
        </ul>
      </Section>
      <Section id="a4" num="04" title="Risk-Based Approach">
        <p>Risk is defined as the likelihood of an event and its consequences. In the context of money laundering and terrorist financing (ML/TF), risk means:</p>
        <ul>
          <li><strong>At the national level:</strong> ML/TF threats and vulnerabilities that jeopardise the integrity of the financial system</li>
          <li><strong>At the platform level:</strong> Threats and vulnerabilities that put Bluvfi at risk of being used to facilitate ML/TF</li>
        </ul>

        <h3>Default Risk Classification</h3>
        <p>All users default to <strong>low risk</strong>, unless specific risk factors are present. Automatic high-risk characteristics include:</p>
        <ul>
          <li>Politically exposed person (PEP)</li>
          <li>A user where a suspicious transaction or terrorist financing report has been filed</li>
          <li>A user who is an identified terrorist or on a sanctions list</li>
          <li>A user for whom we are unable to obtain beneficial ownership information</li>
          <li>A user from a high-risk country (see Section 9)</li>
        </ul>

        <h3>Client &amp; Transaction Risk Factors</h3>
        <ul>
          <li>Politically exposed person, head of an international organisation, or close associate thereof</li>
          <li>Unknown or unclear source of funds</li>
          <li>Large transaction orders to/from high-risk foreign jurisdictions</li>
          <li>Third-party involvement without reasonable justification</li>
          <li>High-risk occupations (e.g., cash-intensive businesses, offshore business, online gambling)</li>
          <li>Unusually complex business structure or transaction patterns</li>
          <li>Non face-to-face user identification without justifiable reason</li>
        </ul>

        <h3>Geographic Risk Factors</h3>
        <ul>
          <li>User resides in a known high-crime area</li>
          <li>User has offshore business activities in high-risk jurisdictions</li>
          <li>User connections to countries with weak AML frameworks</li>
        </ul>

        <h3>Other Suspicious Transaction Indicators</h3>
        <ul>
          <li>Volume, timing, or complexity of transactions inconsistent with the user's personal or business activity</li>
          <li>Value of deposits or transfers inconsistent with stated occupation or source of funds</li>
          <li>Presence of any suspicious indicators outlined in Section 5</li>
        </ul>
      </Section>
      <Section id="a5" num="05" title="Indicators of Suspicious Activity">
        <p>The following are examples of general and industry-specific indicators that may give reasonable grounds to suspect money laundering or terrorist financing. The presence of one or more factors does not automatically require a report, but it does indicate that a more in-depth examination is required.</p>

        <h3>General Indicators</h3>
        <ul>
          <li>User admits to or makes statements about involvement in criminal activities</li>
          <li>User refuses or tries to avoid providing required information, or provides information that is misleading, vague, or difficult to verify</li>
          <li>User produces seemingly false or altered documentation</li>
          <li>User appears to have accounts with several financial institutions for no apparent reason</li>
          <li>User repeatedly uses an address but frequently changes the name involved</li>
          <li>User shows uncommon curiosity about internal controls and monitoring systems</li>
          <li>User presents confusing or inconsistent details about transactions</li>
          <li>User makes inquiries indicating a desire to avoid regulatory reporting</li>
          <li>User is involved in unusual activity inconsistent with their profile</li>
          <li>User appears unusually familiar with money laundering or terrorist financing techniques</li>
          <li>User refuses to produce valid identification documents</li>
          <li>User frequently accesses or transacts from high-risk countries</li>
        </ul>

        <h3>Crypto-Specific Indicators</h3>
        <ul>
          <li>User requests USDC exchanges at rates that significantly exceed standard rates</li>
          <li>User wants to pay transaction fees that greatly exceed posted fees</li>
          <li>User exchanges large volumes of cryptocurrency without clear business justification</li>
          <li>User knows little about recipient wallet addresses and is reluctant to disclose details</li>
          <li>User enters into transactions with counterparties in locations unusual for their profile</li>
          <li>User instructs that funds be handled by a third party on behalf of the payee</li>
          <li>User makes large USDC purchases inconsistent with known financial activity</li>
          <li>User attempts to use the AI assistant to circumvent transaction monitoring or confirmations</li>
        </ul>
      </Section>
      <Section id="a6" num="06" title="Data Requests &amp; KYC">
        <p>To mitigate the risks associated with money laundering and terrorist financing, Bluvfi requires that payments initiated through the platform correspond to legitimate, identifiable purposes — such as subscriptions, utility bills, merchant payments, and investment purchases. Bluvfi is designed to let users pay real-world services (e.g. Netflix, Spotify, utilities, stocks) using USDC through their linked wallet. Payments to merchants and service providers are permitted and are the core purpose of the platform. However, Bluvfi does not facilitate anonymous peer-to-peer transfers with no identifiable purpose, and reserves the right to review or restrict transactions that show signs of money laundering or terrorist financing.</p>
        <p>In accordance with our Know Your Customer (KYC) policy, authorised personnel may carry out user verification. In such cases, the user may be required to provide:</p>
        <ul>
          <li>Information about the services for which funds were received</li>
          <li>Documentation confirming the receipt and withdrawal of funds</li>
          <li>Source of wealth and source of funds documentation</li>
          <li>Government-issued identification or proof of address</li>
          <li>Any additional information reasonably requested by Bluvfi's Compliance team</li>
        </ul>
        <div className={callout}>
          <p>Bluvfi reserves the right to refuse to process a transaction at any stage if it is suspected to involve money laundering or other criminal activity, without prior notice to the user.</p>
        </div>
      </Section>
      <Section id="a7" num="07" title="Restricted Activities &amp; Clients">
        <p>To control ML/TF risk, Bluvfi does not provide services and will refuse or close accounts for users with the following characteristics:</p>

        <h3>Private Individuals</h3>
        <ul>
          <li>Negative information indicating possible relation to proceeds of crime, money laundering, or terrorism</li>
          <li>Funds previously frozen or arrested in connection with suspected criminal activity</li>
          <li>Attempting to avoid provision of information or hide economic activity</li>
          <li>Involvement in trafficking of arms and ammunition</li>
          <li>Unlicensed foreign currency exchange or other unlicensed investment services</li>
          <li>Organisation of escort services or distribution of illegal content</li>
          <li>Cash collection services or unlicensed debt recovery services</li>
          <li>Drug distribution and controlled substances</li>
          <li>Pyramid schemes and multi-level marketing</li>
          <li>Pawnshop services or illegal telemarketing</li>
        </ul>

        <h3>Legal Entities</h3>
        <ul>
          <li>Attempting to avoid provision of information or hide economic activity</li>
          <li>Negative information indicating possible relation to proceeds of crime or terrorism</li>
          <li>Funds previously frozen or arrested in connection with suspected criminal activity</li>
          <li>Unlicensed reinsurance services with lack of proper supervision</li>
          <li>Investment services without proper licensing</li>
          <li>Recognised shell companies with no clear economic purpose</li>
          <li>Unlicensed gambling services</li>
          <li>Unclear reason for establishment with vague economic objectives</li>
          <li>Transactions that are complex, unusually large, or unclear in legal and economic objective</li>
        </ul>

        <h3>Enhanced Due Diligence (EDD)</h3>
        <p>In accordance with internal AML/CFT procedures, Bluvfi classifies users into two risk categories: <strong>low-risk</strong> and <strong>high-risk</strong>. For high-risk users, Enhanced Due Diligence is carried out. A high-risk user is someone:</p>
        <ul>
          <li>Who is a politically exposed person, a family member, or a close associate of one</li>
          <li>With whom financial obligations or claims exceed $10,000 USD</li>
        </ul>
      </Section>
      <Section id="a8" num="08" title="Sanctions">
        <p>Bluvfi is prohibited from transacting with individuals, companies, and countries that are on prescribed Sanctions lists. Bluvfi screens against the relevant sanctions lists in the jurisdictions in which it operates.</p>
        <p>Bluvfi has no AML Risk Appetite for establishing or maintaining a relationship with any natural person or legal entity designated on any of the below lists, or where otherwise prohibited by applicable law or regulation:</p>
        <ul>
          <li>Sanction lists administered by the <strong>United States Office of Foreign Assets Control (OFAC)</strong></li>
          <li>The <strong>United Nations Security Council Sanctions List (UN)</strong></li>
          <li>The <strong>Consolidated List of European Union Financial Sanctions (EU)</strong></li>
          <li>The <strong>List of Specially Designated Nationals and Blocked Persons</strong></li>
          <li>Any other applicable national or international sanctions lists</li>
        </ul>
        <div className={note}>
          <p>Bluvfi pays particular attention to entities from countries on the list of non-cooperative countries and territories drawn up by the <strong>Financial Action Task Force (FATF)</strong> and to monetary operations performed by or on behalf of them.</p>
        </div>
      </Section>
      <Section id="a9" num="09" title="Target Markets &amp; Non-Serviced Countries">
        <p>Bluvfi intends to serve users in the following regions, subject to the restrictions below and to the requirements of each provider:</p>
        <ul>
          <li><strong>Asia</strong>, including Malaysia</li>
          <li><strong>Africa</strong></li>
          <li><strong>North America</strong>, including the United States</li>
          <li><strong>United Kingdom</strong></li>
          <li><strong>Spain</strong></li>
        </ul>
        <p>Availability of individual features, such as investments, may vary by country depending on the rules and onboarding requirements of the relevant provider.</p>
        <p>The target markets above do not include the following countries and jurisdictions, which are excluded even where they fall within a target region. Bluvfi does not open accounts and does not provide services to users from them:</p>
        <div className={cardGrid}>
          {nonServicedCountries.map(c => (
            <div className={card} key={c}>
              <span>{c}</span>
            </div>
          ))}
        </div>
        <div className={callout}>
          <p><strong>Note:</strong> This list reflects countries under comprehensive sanctions as of <strong>September 5, 2026</strong>, per <strong>OFAC</strong> (U.S. Office of Foreign Assets Control), the <strong>UN Security Council Sanctions List</strong>, and the <strong>EU Consolidated Financial Sanctions List</strong>. It does not include FATF grey-list countries that are not under full sanctions. Crimea and the Donbas regions (DNR/LNR) are sanctioned territories — the rest of Ukraine is not restricted. This list is reviewed regularly and is subject to change as sanctions regimes are updated.</p>
        </div>
      </Section>
      <Section id="a10" num="10" title="Monitoring for Suspicious Activity">
        <p>Bluvfi's AML policy includes user and beneficial owner due diligence, ongoing transaction monitoring, and AML reporting policies. All USDC transactions processed through Circle Gateway across our supported mainnet chains are subject to ongoing monitoring.</p>
        <p>At various points in time, Bluvfi may request information regarding transactions carried out through a user's account and the parties to the respective payment.</p>
        <div className={callout}>
          <p>If a user does not respond sufficiently or within a timely manner to an information request, Bluvfi reserves the right to restrict, suspend, or reject any respective payments — and to close the account — subject to the requirements of applicable AML laws and regulations.</p>
        </div>
        <p>Blockchain transactions are immutable and permanently recorded on public ledgers. Bluvfi cooperates with law enforcement agencies and regulatory authorities to provide on-chain transaction data where legally required.</p>
      </Section>
      <Section id="a12" num="11" title="Licensing &amp; Regulatory Status">
        <div className={cardGrid}>
          {[
            { label: 'Company', value: 'Hivepod Digital Solutions Limited' },
            { label: 'RC Number', value: '9663037 (Corporate Affairs Commission, Nigeria)' },
            { label: 'Company Type', value: 'Private company limited by shares' },
            { label: 'Registered Office', value: 'JGX8+V73, 29 Orji Lambo Lasunwo, First Gate opp. LASPOTECH, Lagos, Lagos State, Nigeria' },
          ].map(c => (
            <div className={card} key={c.label}>
              <span className={cardLabel}>{c.label}</span>
              <span>{c.value}</span>
            </div>
          ))}
        </div>
        <p>Hivepod Digital Solutions Limited (RC 9663037), the operator of Bluvfi, is a registered Nigerian company and holds a <strong>DIFC (Dubai) AI &amp; Web 3.0 License</strong>, together with its partnership agreement registration.</p>
        <p>Bluvfi is a technology and software platform. It does not itself carry out regulated money transmission, fiat on/off-ramp, bill payment, brokerage, or custody activities. Each of those activities is performed by a licensed third-party provider under that provider's own licence and regulatory obligations:</p>
        <ul>
          <li><strong>Bill payments</strong> (utilities, cable, internet, subscriptions, gift cards) are fulfilled by <strong>Bitrefill</strong>, a licensed provider</li>
          <li><strong>Fiat on-ramp and off-ramp</strong> are performed by <strong>Credible</strong>, a licensed provider, over UPI fiat rails</li>
          <li><strong>Listed stocks and ETFs</strong> are traded through <strong>Backpack</strong>, a licensed provider, paid in USDC, and <strong>private-market and pre-IPO investments</strong> through <strong>GetEquity</strong>, a licensed provider, where the user holds a KYC-approved GetEquity account</li>
          <li><strong>Wallets</strong> are provided by Privy (non-custodial) and <strong>USDC settlement</strong> by Circle</li>
        </ul>
        <p>The DIFC licence covers technology activities only (it does not permit brokerage, payment processing, or operating an exchange), and Bluvfi does not rely on it for any financial activity. Users of the providers above are also subject to each provider's own KYC and AML requirements.</p>
      </Section>
      <Section id="a13" num="12" title="Custody &amp; End-to-End Fund Flow">
        <div className={callout}>
          <p>Hivepod Digital Solutions does not hold, pool, or have custody of user funds. User funds are held either in the user's own non-custodial wallet or by the provider performing the specific activity (Bitrefill, Credible, Backpack or GetEquity).</p>
        </div>
        <h3>Funding</h3>
        <ol>
          <li>The user signs up and completes KYC. Privy creates a non-custodial embedded wallet that only the user controls.</li>
          <li>The user adds USDC to the wallet, either by sending it from another wallet or by buying it through the licensed Credible on-ramp, which carries out its own KYC and AML checks.</li>
        </ol>
        <h3>Paying bills and subscriptions</h3>
        <ol>
          <li>The user asks the AI assistant to pay a bill, and the assistant queues the request. Nothing executes until the user explicitly confirms.</li>
          <li>On confirmation, USDC moves from the user's wallet to Bitrefill, settled via Circle Gateway x402.</li>
          <li>Bitrefill fulfils the payment or voucher with the biller (utility, cable, internet, streaming) and returns a confirmation.</li>
        </ol>
        <h3>Investing</h3>
        <ol>
          <li>The user confirms an investment order in the app.</li>
          <li>Stock and ETF orders are placed on Backpack and paid in USDC. Private-market investments are made through the user's own KYC-approved GetEquity account.</li>
          <li>The purchased assets are held by Backpack or GetEquity under their own custody arrangements and licences, never by Hivepod.</li>
        </ol>
        <h3>Withdrawals</h3>
        <p>Users can send USDC from their wallet to a wallet they own, or off-ramp to fiat through Credible, which pays out to a bank account in the user's own name. Third-party payouts are not supported.</p>
        <p>Every step above is logged and is subject to monitoring under Section 10.</p>
      </Section>
      <Section id="a14" num="13" title="Compliance Officer &amp; Reporting">
        <p>Bluvfi's AML Compliance Officer is <strong>Barrister Basheer Muhammed Uthman</strong>, the company's external legal counsel, who is responsible for:</p>
        <ul>
          <li>Maintaining and reviewing this AML policy and the risk assessment at least annually</li>
          <li>Receiving internal reports of suspicious activity and deciding whether to escalate</li>
          <li>Filing suspicious activity reports with the competent authorities and handling law-enforcement requests</li>
          <li>Overseeing sanctions screening, training, and record-keeping</li>
        </ul>
        <p>The Compliance Officer reports directly to the company's directors, who remain accountable for compliance. This policy is approved by Taiwo Lateef Aderemi, Co-Founder and Chief Information Officer (CIO).</p>
        <p>The directors of Hivepod Digital Solutions Limited, as registered with the Corporate Affairs Commission, are <strong>Afolabi Ifeoluwa Michael</strong> and <strong>Taiwo Lateef Aderemi</strong>.</p>
      </Section>
      <Section id="a11" num="14" title="Contact Information">
        <p>If you have questions about our AML Policy, need to report suspicious activity, or wish to cooperate with a compliance inquiry, please contact our Compliance team:</p>
        <div className={cardGrid}>
          {[
            { label: 'Compliance Officer', value: 'hivepod@bluvfi.xyz',  href: 'mailto:hivepod@bluvfi.xyz' },
            { label: 'General Support',    value: 'hivepod@bluvfi.xyz',  href: 'mailto:hivepod@bluvfi.xyz' },
            { label: 'Follow Us on X',     value: '@bluvfi',              href: 'https://x.com/bluvfi' },
            { label: 'Telegram Community', value: 'Join our Telegram',    href: 'https://t.me/+KXpDSUAnfg44MTg0' },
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
