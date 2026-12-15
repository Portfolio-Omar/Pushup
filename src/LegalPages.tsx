import './LegalPages.css'

type Section = { title: string; body: string[] }
const pages: Record<string, { eyebrow: string; title: string; intro: string; sections: Section[] }> = {
  terms: {
    eyebrow: 'IMPORTANT INFORMATION',
    title: 'Terms & Conditions',
    intro: 'These draft terms explain the proposed rules for using PushUp Credit’s website and credit services. A final version must be reviewed, completed with the lender’s registered details and approved before live lending begins.',
    sections: [
      { title: '1. Who provides the service', body: ['“PushUp Credit”, “we”, “us” and “our” refer to the lending business operating this platform. Before these terms are used for live lending, the registered legal name, registration details, physical address and any required regulatory or licensing information must be inserted here.', 'The website is currently a front-end demonstration. It does not itself approve applications, verify payments or transfer loan funds.'] },
      { title: '2. Eligibility and applications', body: ['Applicants must provide accurate, complete and current information and meet the lender’s eligibility and affordability checks. Submitting an application does not guarantee approval or an offer.', 'We may ask for identity, contact, residence, business, income and guarantor information where reasonably necessary for an application. Original documents may be checked by an authorised officer.'] },
      { title: '3. Loan offers and charges', body: ['Before accepting a loan, a customer must receive a written offer or loan agreement stating the principal, all fees and charges, total amount repayable, repayment dates and amounts, payment methods, consequences of late or missed payments, and any applicable security or guarantee obligations.', 'No rate, fee, penalty or other charge is created by the illustrative calculator on this website. Only charges clearly disclosed in the final loan agreement and permitted by applicable law may be applied.'] },
      { title: '4. Repayments and records', body: ['Customers should pay only through payment channels confirmed by the lender and retain transaction confirmations. A payment is treated as received when it has been verified and allocated to the correct account.', 'The current demonstration repayment form records entries locally and does not verify an M-Pesa transaction with Safaricom. Do not treat a demo receipt or screen as proof of payment.'] },
      { title: '5. Late or missed payments', body: ['If a payment is missed, the lender may contact the customer to understand the situation, provide an account statement and agree on a lawful way forward. Any default charge, recovery cost, credit-reference reporting or enforcement step must be lawful, proportionate, disclosed in the signed agreement and subject to applicable notice and dispute rights.', 'A guarantor is responsible only to the extent of a valid, informed and properly documented guarantee. A guarantor must be given the relevant terms before agreeing.'] },
      { title: '6. Customer responsibilities', body: ['Keep your phone number and contact details current, protect your login credentials, promptly report suspected fraud or unauthorised access, and tell us if information on your account is incorrect.', 'Do not submit another person’s identity documents or personal information without a lawful basis and the required notice or consent.'] },
      { title: '7. Privacy, complaints and changes', body: ['Personal information must be handled in accordance with the applicable privacy notice and Kenyan data-protection requirements. See our Privacy Policy for details.', 'You may raise a complaint using the contact details on this website. We will explain how it can be reviewed and escalated. Material changes to these terms will be communicated before they apply to a new or continuing service, as required by law.'] },
      { title: '8. Governing law', body: ['These terms are intended to operate subject to the laws of Kenya. Any dispute process or court jurisdiction must be applied consistently with mandatory consumer-protection and other applicable laws.'] }
    ]
  },
  privacy: {
    eyebrow: 'YOUR INFORMATION',
    title: 'Privacy Policy',
    intro: 'This draft notice describes the personal information a lending service may need and how it should be protected. The final controller identity, contact details, retention periods and operational safeguards must be confirmed before real customer data is collected.',
    sections: [
      { title: '1. Who is responsible', body: ['The data controller is the registered legal entity operating PushUp Credit. Its full legal name, postal and physical address, and privacy contact must be published here before launch.'] },
      { title: '2. Information we may collect', body: ['Depending on the service requested, information may include name, phone number, national ID details, residence, business and affordability information, application records, repayment records, guarantor details and customer-support communications.', 'Identity photographs and copies of national identity documents are highly sensitive in practice. They should be collected only when necessary, through secure channels, with clear access restrictions.'] },
      { title: '3. Why information is used', body: ['Information may be used to assess applications and affordability, verify identity, administer an agreed loan, receive and reconcile repayments, communicate with customers, prevent fraud, handle complaints and meet legal obligations. Each purpose must have an appropriate lawful basis.'] },
      { title: '4. Sharing and service providers', body: ['Information should only be shared where necessary and lawful, for example with authorised payment providers, identity-verification providers, professional advisers or competent authorities. Service providers must be subject to appropriate confidentiality and security terms. We do not sell customer personal information.'] },
      { title: '5. Security and retention', body: ['Appropriate technical and organisational safeguards should include role-based access, secure encrypted storage and transmission, audit logs, backups, staff confidentiality controls and a documented incident-response process.', 'Information should be kept only for as long as necessary for the stated purpose or a legal requirement, then securely deleted or anonymised. Exact retention periods must be approved and published before launch.'] },
      { title: '6. Your rights and choices', body: ['Subject to applicable law, individuals may have rights to be informed, access their information, request correction or deletion, object to or restrict certain processing, and raise a complaint with the relevant data-protection authority. Requests should be sent to the published privacy contact.'] },
      { title: '7. Cookies and website data', body: ['The live website should explain any analytics, session or preference cookies it uses and provide choices where required. This prototype does not establish a complete cookie-consent or production analytics system.'] },
      { title: '8. Contact and updates', body: ['For privacy questions, contact +254 725 409 996 or omarywashe001@gmail.com while the final registered data-controller contact is being confirmed. This contact is not a substitute for publishing the legal entity’s official privacy contact before launch.'] }
    ]
  },
  responsible: {
    eyebrow: 'BORROW WITH CONFIDENCE',
    title: 'Responsible Lending',
    intro: 'Credit should be understandable, affordable and freely chosen. PushUp Credit’s intended approach is to put customer understanding and fair treatment ahead of loan volume.',
    sections: [
      { title: 'Affordability before approval', body: ['Applications should be assessed using relevant and proportionate information about income, business cash flow, existing obligations and essential living expenses. Approval should not be based only on the amount requested.', 'Customers should never be encouraged to borrow more than they can reasonably repay. A loan request may be reduced or declined where affordability is not demonstrated.'] },
      { title: 'Clear offers', body: ['Before a customer accepts, provide the principal, all charges, total repayment, instalment amount, due dates, payment channels and consequences of late payment in writing. Give the customer time to read and ask questions.'] },
      { title: 'Guarantors', body: ['A guarantor must understand the amount and scope of the guarantee, the circumstances in which it may be called upon and the process for release. Do not pressure relatives, spouses or neighbours to guarantee a loan. Obtain informed agreement and verify identity lawfully.'] },
      { title: 'Fair collections', body: ['Collections should be respectful, private and free from threats, harassment, public shaming or disclosure of a borrower’s debt to unrelated people. Contact should occur at reasonable times and follow applicable law.', 'Where a customer experiences difficulty, staff should listen, explain the account and consider a practical, documented arrangement where appropriate.'] },
      { title: 'No surprise charges', body: ['No automatic penalty or extra fee should be added unless it is lawful, clearly disclosed in advance, included in the customer’s agreement and properly authorised.'] },
      { title: 'Questions or complaints', body: ['Customers can ask for a statement, challenge an amount, report inappropriate collection conduct or raise a complaint through our Contact page.'] }
    ]
  },
  fees: {
    eyebrow: 'TRANSPARENT PRICING',
    title: 'Fees & Charges',
    intro: 'There is no confirmed live tariff published on this prototype. The figures shown in the loan calculator are illustrative only and must not be treated as an offer or an approved rate.',
    sections: [
      { title: 'What a real offer must show', body: ['Every written offer should state the loan principal, interest or financing charge, any applicable service or transaction fee, the total amount repayable, instalment amounts and due dates, and any lawful default-related charge.', 'The customer should be able to understand the total cost before accepting. No undisclosed charge should be added later.'] },
      { title: 'Calculator examples', body: ['Any percentage or amount displayed in a demonstration calculator is sample data only. It is not a commitment by PushUp Credit to lend at that rate.', 'Do not pay an individual or agent an upfront fee to secure approval unless the fee is part of a verified, lawful and clearly documented process. Confirm payment instructions directly with the business.'] },
      { title: 'Need a breakdown?', body: ['Ask for a written breakdown before signing. If a charge is unclear or differs from the signed agreement, pause payment and contact the business through its verified contact channel.'] }
    ]
  },
  eligibility: {
    eyebrow: 'APPLICATION GUIDANCE',
    title: 'Eligibility & How to Apply',
    intro: 'Applications are currently handled through administrator-assisted onboarding. The online customer application and automated eligibility checks are not live in this prototype.',
    sections: [
      { title: 'Basic information', body: ['An applicant may be asked for their full legal name, a working Kenyan phone number, national ID details, village or residence, and information about their source of income or business.'] },
      { title: 'Identity documents', body: ['Where required, an authorised officer may inspect the applicant’s national ID and a recent passport-style photograph. Do not send identity documents to unofficial numbers or public channels.'] },
      { title: 'Guarantor information', body: ['If a guarantee is required, the proposed guarantor should be told what the guarantee means before providing their details or agreeing. A guarantor’s identity and consent must be checked separately.'] },
      { title: 'Assessment and decision', body: ['The lender should assess affordability, verify information, explain any offer and provide the full loan agreement. Submitting documents does not guarantee approval or disbursement.'] },
      { title: 'Before accepting', body: ['Read the total repayment amount, daily or other instalment, due dates, fees, late-payment provisions and guarantee terms. Ask questions and keep a copy of the signed agreement.'] }
    ]
  },
  help: {
    eyebrow: 'WE ARE HERE TO HELP',
    title: 'Help Centre',
    intro: 'Find answers about applications, repayments, documents and account support. The platform is still a prototype, so some digital features are not yet connected to live services.',
    sections: [
      { title: 'How do I apply?', body: ['Contact the team or visit the authorised onboarding office. An administrator will explain the required information and documents and record your application.'] },
      { title: 'How do I confirm a repayment?', body: ['Use only the payment instructions provided in your signed agreement or confirmed directly by the business. Keep the M-Pesa confirmation message. The current demo does not verify M-Pesa transactions.'] },
      { title: 'I think my balance is wrong', body: ['Request an account statement showing the original amount, each verified payment, charges agreed in writing and the current balance. Provide the transaction reference for any payment that is missing.'] },
      { title: 'I cannot repay on time', body: ['Contact the team as early as possible. Explain your circumstances and ask whether a lawful, affordable arrangement can be considered. Do not ignore collection messages, but report harassment or threats.'] },
      { title: 'How do I make a complaint?', body: ['Use the Contact page and include your name, a safe contact method, the issue and any relevant reference. Avoid sending full identity-document images through ordinary email or WhatsApp unless a secure process has been confirmed.'] }
    ]
  },
  contact: {
    eyebrow: 'TALK TO OUR TEAM',
    title: 'Contact PushUp Credit',
    intro: 'For questions about an application, account, repayment or complaint, use the contact details below. Do not send passwords, PINs or full identity-document images through an unverified channel.',
    sections: [
      { title: 'Phone and WhatsApp', body: ['Call or message +254 725 409 996. Ask to confirm that you are speaking with an authorised PushUp Credit representative before sharing personal information.'] },
      { title: 'Email', body: ['Email omarywashe001@gmail.com. For sensitive privacy requests, use the final official privacy contact once the registered legal entity details are published.'] },
      { title: 'Complaints', body: ['Include the date, issue, relevant application or loan reference and the outcome you are seeking. We aim to acknowledge complaints promptly and provide a clear response. A formal complaints timetable and escalation contact must be approved and published before live operations.'] }
    ]
  },
  about: {
    eyebrow: 'ABOUT PUSHUP',
    title: 'A clearer way to move forward',
    intro: 'PushUp Credit is being developed as a simple credit-management experience for customers and lending teams, with a focus on clear terms, visible repayment progress and respectful support.',
    sections: [
      { title: 'Our approach', body: ['We believe customers should understand the full cost and obligations of a loan before accepting it. Applications should be assessed responsibly, and repayment records should be clear and accurate.'] },
      { title: 'A platform in development', body: ['The current website is a front-end prototype. Customer authentication, secure document storage, live database records, payment verification and actual disbursement integrations are not yet connected.'] },
      { title: 'Our commitment', body: ['We aim to build a service that treats people fairly, protects their information and makes it easier to ask questions or raise concerns.'] }
    ]
  },
  security: {
    eyebrow: 'KEEP YOUR ACCOUNT SAFE',
    title: 'Security & Fraud Awareness',
    intro: 'Protect your personal information and only interact with representatives and payment channels you have independently confirmed.',
    sections: [
      { title: 'Never share secrets', body: ['Never share your M-Pesa PIN, one-time password, banking password or device unlock code with anyone claiming to work for PushUp Credit. Staff should not ask you for these secrets.'] },
      { title: 'Verify payment instructions', body: ['Confirm the official paybill, till or recipient details directly with the business using a trusted contact method and the written loan agreement. Do not pay a personal number based only on an unsolicited message.'] },
      { title: 'Protect identity documents', body: ['Only provide identity documents when necessary and through an authorised, secure process. Ask why the information is needed, who can access it and how long it will be retained.'] },
      { title: 'Report suspicious activity', body: ['If you receive a suspicious request, lose access to your phone or believe your information has been exposed, contact the business promptly and preserve relevant messages or transaction references.'] }
    ]
  },
  complaints: {
    eyebrow: 'YOUR VOICE MATTERS',
    title: 'Complaints & Dispute Resolution',
    intro: 'You have the right to ask questions and challenge information you believe is incorrect. We intend to handle concerns respectfully and without retaliation.',
    sections: [
      { title: 'What to include', body: ['Describe what happened, when it happened, the people or channels involved, the relevant application or loan reference and the resolution you are requesting. Share only the minimum personal information needed.'] },
      { title: 'How to submit', body: ['Call or WhatsApp +254 725 409 996, or email omarywashe001@gmail.com. Request confirmation that your complaint has been received and keep a copy of your correspondence.'] },
      { title: 'Review and escalation', body: ['The business should review the facts, check payment and account records, explain its findings and correct any confirmed error. A formal service-level target and independent escalation details must be inserted after the operating entity and applicable regulator are confirmed.'] }
    ]
  }
}

const links = [
  ['About', '/about'], ['Eligibility', '/eligibility'], ['Fees & charges', '/fees'],
  ['Responsible lending', '/responsible-lending'], ['Terms & conditions', '/terms'],
  ['Privacy policy', '/privacy'], ['Security', '/security'], ['Help centre', '/help'],
  ['Complaints', '/complaints'], ['Contact', '/contact']
]
export default function LegalPages({ path = window.location.pathname }: { path?: string }) {
  const key = path.split('/').filter(Boolean).join('').replaceAll('-', '') || 'about'
  const routeMap: Record<string,string> = { 'responsiblelending':'responsible', 'terms':'terms', 'termsandconditions':'terms', 'privacy':'privacy', 'privacypolicy':'privacy', 'fees':'fees', 'eligibility':'eligibility', 'help':'help', 'faq':'help', 'contact':'contact', 'about':'about', 'security':'security', 'complaints':'complaints' }
  const page = pages[routeMap[key] || 'about']
  return <div className="legal-site">
    <header className="legal-header"><a href="/" className="legal-brand"><img src="/pushup-logo.svg" alt="PushUp Credit"/></a><nav><a href="/about">About</a><a href="/eligibility">How it works</a><a href="/help">Help</a><a href="/contact">Contact</a></nav><a className="legal-login" href="/">Customer access <span>↗</span></a></header>
    <main className="legal-main">
      <div className="legal-breadcrumb"><a href="/">Home</a><span>/</span>{page.title}</div>
      <div className="legal-hero"><span>{page.eyebrow}</span><h1>{page.title}</h1><p>{page.intro}</p></div>
      <div className="legal-layout"><aside><b>Explore PushUp</b>{links.map(([label,url])=><a className={path.includes(url.slice(1))?'selected':''} href={url} key={url}>{label}<span>↗</span></a>)}</aside><article className="legal-content">{page.sections.map((section,i)=><section key={section.title}><h2>{section.title}</h2>{section.body.map(p=><p>{p}</p>)}</section>)}<div className="legal-note"><b>Important:</b> This page is a draft website disclosure, not a substitute for a signed loan agreement or legal advice. The operating entity, regulatory status, approved product terms and contact details must be verified before live lending.</div></article></div>
    </main>
    <footer className="legal-footer"><div><img src="/pushup-logo.svg" alt="PushUp Credit"/><p>Clear terms. Responsible choices. Progress you can understand.</p></div><div className="legal-footer-links">{links.map(([label,url])=><a href={url} key={url}>{label}</a>)}</div><small>© {new Date().getFullYear()} PushUp Credit. All rights reserved.</small></footer>
  </div>
}
