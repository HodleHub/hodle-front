import { stablecoinApiLinks } from './englishStablecoinApi'
import type { TopicPage } from '../../types/topic'
import { quoteExample } from '../quoteExample'

export const englishPixStablecoin: TopicPage = {
  slug: 'en/pix-stablecoin-api',
  language: 'en',
  translations: {
    'pt-BR': '/api-pix-stablecoin',
    en: '/en/pix-stablecoin-api',
  },
  title: 'Brazil Pix stablecoin API: ramps and wallets',
  h1: 'Connect Brazil’s Pix to your stablecoin product',
  description:
    'Build Pix on-ramps and off-ramps with Hodle’s REST API. Compare custody, published fees, KYC/KYB, supported flows and integration steps.',
  keywords: [
    'Brazil Pix stablecoin API',
    'Brazil on-ramp off-ramp',
    'stablecoin neobank Brazil',
  ],
  primaryKeyword: 'api pix stablecoin',
  updatedAt: '2026-12-26T00:00:00-03:00',
  changeFrequency: 'monthly',
  priority: 0.8,
  kicker: 'FOR DEVELOPERS AND PRODUCT TEAMS',
  subhead:
    'Hodle provides software and API infrastructure for businesses connecting Brazilian real payments with digital assets. Add Pix collections, stablecoin-funded payouts and self-custodial wallets to your fintech or neobank.',
  heroIcons: [
    {
      src: '/pix.svg',
      label: 'Pix',
    },
    {
      src: '/usdt.svg',
      label: 'USDT',
    },
    {
      src: '/usdc.svg',
      label: 'USDC',
    },
    {
      src: '/base.png',
      label: 'Base',
    },
  ],
  ctaSubhead:
    'Read the documentation, check the requirements for your flow and talk to our team to enable your account.',
  ctaPrimary: {
    label: 'Read the API docs',
    href: 'https://docs.hodle.com.br',
  },
  ctaSecondary: {
    label: 'Talk to sales',
    href: 'https://api.whatsapp.com/send?phone=5511960000445',
  },
  sections: [
    {
      id: 'on-ramp-off-ramp',
      kind: 'COMPARISON',
      heading: 'Which Pix and stablecoin flow do you need?',
      body: 'An on-ramp converts Brazilian reais into digital assets. An off-ramp converts digital asset balances into BRL for a Pix payment. Availability depends on the specific asset, network, account and operation.',
      bullets: [],
      icons: [],
      comparison: {
        headers: ['Criterion', 'Availability and conditions'],
        rows: [
          [
            'Pix collection by API',
            'POST /api/deposit/asset starts the on-ramp flow. Select an asset and network available to your account and track delivery.',
          ],
          [
            'Stablecoin-funded Pix payout',
            'POST /api/wallet/payout. Documented examples include USDT on Polygon or Tron and USDC on Base. Verification and flow permissions apply.',
          ],
          [
            'Automatic delivery to an external wallet',
            'A static Pix key or QR can trigger USDC delivery on Base. Requires verification, commercial enablement and a whitelisted default external wallet. Production only.',
          ],
          [
            'Pix to USDT checkout',
            'A hosted checkout uses a dynamic Pix charge. It is separate from the automatic static-key flow.',
          ],
          [
            'Lightning to Pix',
            'POST /api/lightning/invoice starts the invoice flow. Paying the invoice triggers the Pix payment.',
          ],
        ],
      },
      code: null,
      image: null,
      links: [
        {
          label: 'On-ramp reference',
          href: 'https://docs.hodle.com.br/docs/deposit-asset',
        },
        {
          label: 'Payout reference',
          href: 'https://docs.hodle.com.br/docs/wallet-payout',
        },
      ],
    },
    {
      id: 'operating-model',
      kind: 'COMPARISON',
      heading: 'Wallet authorization, verification and responsibilities',
      body: 'Hodle is a software company, not a bank. In the PIN-based API flow, the application supplies walletPin and protectedSymmetricKey for the source wallet; the server temporarily unlocks the key in memory to sign. The integrating platform must protect subaccount credentials and control their use. Licensed and/or regulated partners execute regulated funds flows and financial services.',
      bullets: [],
      icons: [],
      comparison: {
        headers: ['Criterion', 'Availability and conditions'],
        rows: [
          [
            'Wallet authorization',
            'The PIN-based flow requires walletPin and protectedSymmetricKey for server-side signing. An API key alone does not replace these credentials; access depends on the credentials and permissions granted to the integration.',
          ],
          [
            'KYC and KYB',
            'Production access requires the applicable individual or business verification and flow enablement.',
          ],
          [
            'Production',
            'Use api.hodle.com.br with a production key, an approved account and the required permissions. Network support is specific to each operation.',
          ],
          [
            'White-label and neobank products',
            'Your business owns its customer experience and operating model. Using Hodle does not transfer a partner’s licence to your business.',
          ],
        ],
      },
      code: null,
      image: null,
      links: [
        {
          label: 'Terms and responsibilities (Portuguese)',
          href: '/termos',
        },
        {
          label: 'KYC and third-party operations',
          href: 'https://docs.hodle.com.br/docs/kyc',
        },
      ],
    },
    {
      id: 'pricing',
      kind: 'COMPARISON',
      heading: 'Published fees for Pix on-ramps and off-ramps',
      body: 'Hodle publishes a commercial volume schedule from 1% to 0.5% for USDT and USDC, with a BRL 0.75 minimum, for operations covered by a proposal or contract that adopts those terms. API payouts, Lightning and wallet flows may have their own pricing. Check the account terms and the operation’s quote before confirming.',
      bullets: [],
      icons: [],
      comparison: {
        headers: ['Criterion', 'Availability and conditions'],
        rows: [
          [
            'Commercial volume schedule',
            'For covered operations: 1% up to BRL 100,000 monthly volume; intermediate tiers of 0.9%, 0.8%, 0.7% and 0.6%; 0.5% above BRL 5 million. Minimum BRL 0.75. This does not automatically price every endpoint.',
          ],
          [
            'Service fee example',
            'For an operation covered by the commercial schedule, BRL 1,000 at the 1% tier means a BRL 10 service fee. This is not an exchange-rate quote or a promised net token amount.',
          ],
          [
            'Named business account issuance',
            'One-time BRL 20,000 setup to enable issuance. This setup is not required for on-ramp or off-ramp use.',
          ],
          [
            'Asset conversion and cross-network transfers',
            'No single public price table; confirm the pair, network and commercial terms before execution.',
          ],
        ],
      },
      code: null,
      image: null,
      links: [
        {
          label: 'Full pricing table (Portuguese)',
          href: '/precos',
        },
        {
          label: 'Quote and fee breakdown API',
          href: 'https://docs.hodle.com.br/docs/quote',
        },
      ],
    },
    {
      id: 'integration',
      kind: 'STEPS',
      heading: 'From your API key to the first operation',
      body: 'Start with a quote, which moves no funds. Handle rejected requests, pending states and reconciliation before opening the flow to your customers.',
      bullets: [
        'Get a Hodle API key and call api.hodle.com.br. Keep the key on your backend.',
        'Use Authorization: Bearer YOUR_API_KEY. X-API-Key is also accepted. Never put API keys in a URL, frontend code or logs.',
        'Call POST /api/quote for indicative pricing. It neither executes a payment nor locks a rate.',
        'For payouts, obtain the selected wallet’s protected key with POST /api/wallet/keys. Follow the documented wallet PIN and subaccount scope requirements, and cache protected key material per wallet.',
        'Confirm the beneficiary and the payout quote through POST /api/wallet/payout/beneficiary before asking the user to approve the payment.',
        'Persist the transactionId, check GET /api/wallet/payout/{transactionId} and verify webhook signatures. An accepted request is not settlement confirmation.',
      ],
      icons: [],
      comparison: null,
      code: null,
      image: null,
      links: [
        {
          label: 'Integration guide',
          href: 'https://docs.hodle.com.br/docs/integration-guide',
        },
        {
          label: 'Wallet keys and selection',
          href: 'https://docs.hodle.com.br/docs/wallet-keys',
        },
        {
          label: 'Confirm the beneficiary',
          href: 'https://docs.hodle.com.br/docs/wallet-payout-beneficiary',
        },
      ],
    },
    {
      id: 'example',
      kind: 'CODE',
      heading: 'A documented quote request',
      body: 'Set the environment variable to your API key on your backend. This request quotes BRL 100 into USDC via Base without moving funds or locking a rate.',
      bullets: [],
      icons: [],
      comparison: null,
      code: { ...quoteExample, label: 'cURL · quote · no payment execution' },
      image: null,
      links: [
        {
          label: 'Quote parameters and response',
          href: 'https://docs.hodle.com.br/docs/quote',
        },
      ],
    },
    {
      id: 'reconciliation',
      kind: 'COMPARISON',
      heading: 'Handle pending states, failures and retries',
      body: 'Release an order only after its expected final state. Request acceptance, Pix receipt and on-chain delivery are separate stages.',
      bullets: [],
      icons: [],
      comparison: {
        headers: ['Criterion', 'Availability and conditions'],
        rows: [
          [
            'Pending operation',
            'Keep its identifier and check status. Do not create a new payment because the existing one is pending.',
          ],
          [
            'Duplicate webhook',
            'Verify the signature and deduplicate the event before changing an order or balance.',
          ],
          [
            '401 or 403',
            'Check the host and key environment. A 403 may indicate missing flow permissions or verification.',
          ],
          ['429', 'Respect Retry-After when present and apply backoff.'],
          [
            'Timeout after submission',
            'An unknown result is not a failed payment. Resolve the existing operation before considering a new submission.',
          ],
        ],
      },
      code: null,
      image: null,
      links: [
        {
          label: 'Webhook catalogue and signatures',
          href: 'https://docs.hodle.com.br/docs/webhooks',
        },
        {
          label: 'Stablecoin to Pix integration guide',
          href: 'https://docs.hodle.com.br/docs/flow-stable-pix',
        },
      ],
    },
  ],
  faqSubhead: 'Questions to answer before choosing your infrastructure.',
  faq: [
    {
      question: 'Does Hodle offer on-ramp and off-ramp APIs in Brazil?',
      answer:
        'Yes. The REST API connects Pix collection to digital asset delivery and supports Pix payouts funded from stablecoin balances. Availability depends on the asset, network, flow permissions and verification.',
    },
    {
      question: 'How does an integration authorize wallet transactions?',
      answer:
        'In the PIN-based flow, the application supplies walletPin and protectedSymmetricKey for the source wallet. The server temporarily unlocks the key in memory to sign. The integrating platform must protect subaccount credentials and control their use. An API key alone does not replace these credentials; check the signing model for your chosen flow.',
    },
    {
      question: 'Are Hodle’s fees only available on request?',
      answer:
        'No. The pricing page publishes a commercial volume schedule for operations covered by the proposal or contract. API payouts and Lightning have specific rules; check the flow documentation and the fee in the account’s quote before confirming. Asset conversions and cross-network transfers require confirmation of the applicable terms.',
    },
    {
      question: 'Can I use every supported network for every API operation?',
      answer:
        'No. Confirm support for the exact asset, network and operation. For example, automatic static-key Pix collection delivers USDC on Base; it does not imply USDT or other-network support in that same flow.',
    },
    {
      question: 'Do I need a licence to build with the API?',
      answer:
        'Requirements depend on your business model. Hodle is a software company, not a bank or financial institution. An API integration does not replace legal assessment of your operation or transfer a partner’s licences to your business.',
    },
  ],
  related: [
    ...stablecoinApiLinks,
    {
      label: 'API documentation',
      href: 'https://docs.hodle.com.br',
    },
    {
      label: 'Full pricing (Portuguese)',
      href: '/precos',
    },
    {
      label: 'Neobank infrastructure (Portuguese)',
      href: '/neobank',
    },
    {
      label: 'Ler em português',
      href: '/api-pix-stablecoin',
    },
  ],
  ogImage: '/og-image-v2.png',
}
