/**
 * Localized copy and metadata for `src/content/pages/legal/privacy.mdx`.
 */
export const privacy = {
  title: 'Privacy',
  summary:
    'How Community Launch handles minimal data, accounts, public listings, and privacy.',
  header: {
    heading: 'Privacy',
    updated: '**Last updated:** December 24, 2026',
    lead: 'Community Launch is designed to help neighbors connect locally while collecting as little personal information as practical. This page explains what information the service handles and where it is stored.',
  },
  calloutTop:
    '**Our privacy commitment:** Community Launch uses **no third-party analytics, no advertising, and no behavioral tracking**. You do not need an account to browse public guides, places, or gatherings.',
  browsing: {
    title: 'Browsing the site',
    intro: 'You can explore public pages without signing in.',
    body: "We retain minimal server logs solely for aggregated reliability and performance metrics to understand how to improve the site. We also encourage privacy tools like the Electronic Frontier Foundation's **Privacy Badger**.",
  },
  accounts: {
    title: 'Accounts',
    intro:
      'You need an account to create a gathering proposal, submit a community, or add a third place.',
    body: 'To operate your account, we collect and store your **email address and authentication credentials** using **Amazon Web Services (AWS)** in the United States.',
  },
  listings: {
    heading: 'Published listings (everything is public)',
    intro:
      '**At this stage, everything you publish on Community Launch is completely public** and visible to anyone on the internet—even without an account. There are currently no private groups or members-only boards.',
    items: [
      'A listing may include a group name, description, schedule, public venue or general neighborhood area, and an optional public contact email.',
      '**Do not post anything you would not share on a public library bulletin board**—avoid including your home address, personal phone number, or sensitive personal details.',
    ],
  },
  providers: {
    heading: 'Service providers and maps',
    body: 'We use **Amazon Web Services (AWS)** to host the application, database, and map tiles. Like any web host, AWS receives technical request data—such as your IP address and browser user-agent—needed to deliver pages and map imagery to your device.',
  },
  contactSection: {
    heading: 'Contact, safety reports, and data deletion',
    safety: {
      title: 'Safety reports and messages',
      body1:
        'If you email us, we receive your email address and message contents so we can review and respond. Please share only what is needed to explain a safety concern.',
      body2:
        'Records are retained until resolved or until you ask us to delete them.',
    },
    deletion: {
      title: 'Requesting corrections or deletion',
      body1:
        'To delete your account, remove a listing, or correct your information, email [hello@communitylaunch.app](mailto:hello@communitylaunch.app).',
      body2:
        'We will reply to the email address on file to verify the request before removing records.',
    },
  },
  calloutBottom:
    '**Project stewardship notice:** Community Launch is currently operated by one person on an unpaid, open-source basis, and listings are not routinely monitored. While we review messages sent to [hello@communitylaunch.app](mailto:hello@communitylaunch.app) as quickly as possible, response times cannot be guaranteed. If someone is in immediate danger, always contact local emergency services.',
  actions: {
    primaryCta: 'Read Terms of Use',
    secondaryCta: 'Contact us',
  },
};
