import type { CookiesSections } from './sections'

/** Traduction du texte italien, à faire relire par le festival. */
export const cookiesEn: CookiesSections = {
  introduction: {
    title: 'Introduction',
    blocks: [
      'This document describes the Cookie Policy of the website www.akwabafestival.it, run by the association DESTINATION WEST AFRICA APS, based at Viale Caduti Guerra di Liberazione n. 312, 00128 Rome, Italy (the “Controller”).',
      'In accordance with Regulation (EU) 2016/679 (GDPR), Italian Legislative Decree 196/2003 (Privacy Code) and the guidelines on cookies of the Italian data protection authority (Garante), this document informs users about the use of cookies and tracking technologies on the site.',
    ],
  },
  definition: {
    title: 'What cookies are',
    blocks: [
      'Cookies are small text files that the websites a user visits send to their device (computer, tablet, smartphone), where they are stored and then sent back to the same sites on the next visit.',
      'Cookies allow the site to recognise the user’s browser and remember certain information. They can be classified as:',
      {
        rows: [
          [
            'Session cookies',
            'deleted automatically when the browser is closed;',
          ],
          [
            'Persistent cookies',
            'stored on the device for a set period or until they are deleted manually;',
          ],
          ['First-party cookies', 'set by the site being visited;'],
          [
            'Third-party cookies',
            'set by domains other than the site being visited.',
          ],
        ],
      },
    ],
  },
  types: {
    title: 'Types of cookies used',
    blocks: [
      { heading: '3.1 Technical and strictly necessary cookies' },
      'These cookies are essential for the site to work correctly and do not require the user’s consent, under Art. 122 of Italian Legislative Decree 196/2003.',
      {
        rows: [
          [
            'WordPress session cookies',
            'managing authentication and browsing preferences;',
          ],
          [
            'WooCommerce cookies',
            'managing the shopping cart and the checkout process;',
          ],
          [
            'Security cookies (Really Simple Security)',
            'protection against unauthorised access and cyberattacks;',
          ],
          ['Complianz cookies', 'storing cookie consent preferences;'],
          [
            'Aruba HiSpeed Cache cookies',
            'optimising the site’s performance and loading speed.',
          ],
        ],
      },
      { heading: '3.2 Analytics cookies' },
      'With the user’s consent, we use analytics tools to understand how users interact with the site:',
      {
        rows: [
          [
            'Google Analytics (through Site Kit by Google)',
            'collects aggregated and anonymous data on visits, pages viewed and traffic sources. The data is processed in aggregated and anonymised form. Duration: up to 2 years.',
          ],
        ],
      },
      { heading: '3.3 Marketing and profiling cookies' },
      'With the user’s prior explicit consent, we may use cookies for marketing purposes. At present the site does not use its own profiling cookies. Any third-party advertising cookies will be listed in the cookie banner.',
      { heading: '3.4 Third-party cookies' },
      'The site includes third-party services that may set their own cookies:',
      {
        rows: [
          [
            'Stripe',
            'secure payment processing. Cookies necessary to complete transactions;',
          ],
          ['Google Maps', 'displaying interactive maps;'],
          ['Google Fonts', 'loading typefaces;'],
          ['Slider Revolution', 'interactive multimedia content;'],
          ['WP Mail SMTP', 'managing transactional emails.'],
        ],
      },
      'The Controller has no direct control over the cookies set by these services. Please consult the privacy policies of the respective providers.',
    ],
  },
  consent: {
    title: 'Managing consent',
    blocks: [
      'On the first visit to the site, a cookie banner (managed by the Complianz plugin) is shown that allows the user to:',
      {
        list: [
          'Accept all cookies;',
          'Refuse non-essential cookies;',
          'Customise their preferences by category.',
        ],
      },
      'Consent may be withdrawn at any time through the “Impostazioni cookie” (cookie settings) link in the site footer or through the browser settings.',
    ],
  },
  browser: {
    title: 'How to disable cookies in the browser',
    blocks: [
      'Users can set their browser to refuse all cookies or to notify them when a cookie is sent. Disabling technical cookies may prevent the site from working properly.',
      'Instructions for the main browsers:',
      {
        rows: [
          [
            'Google Chrome',
            'Menu > Settings > Privacy and security > Cookies and other site data;',
          ],
          [
            'Mozilla Firefox',
            'Menu > Settings > Privacy & Security > Cookies and Site Data;',
          ],
          ['Safari', 'Preferences > Privacy > Manage Website Data;'],
          ['Microsoft Edge', 'Menu > Settings > Cookies and site permissions.'],
        ],
      },
    ],
  },
  retention: {
    title: 'Data retention',
    blocks: [
      'Data collected through cookies is kept for the time strictly necessary for the purposes for which it was collected, in accordance with the applicable law. Technical session cookies are deleted when the browser is closed; persistent cookies have a variable duration, stated in the cookie banner information.',
    ],
  },
  rights: {
    title: 'User rights',
    blocks: [
      'With regard to the processing of personal data through cookies, users have the right to:',
      {
        list: [
          'Access their personal data (Art. 15 GDPR);',
          'Rectify inaccurate data (Art. 16 GDPR);',
          'Obtain the erasure of their data (Art. 17 GDPR);',
          'Restrict processing (Art. 18 GDPR);',
          'Object to processing (Art. 21 GDPR);',
          'Lodge a complaint with the Italian data protection authority (www.garanteprivacy.it).',
        ],
      },
      'To exercise their rights, users may contact the Controller by writing to info@akwabafestival.it or to the postal address given at the beginning of this document.',
    ],
  },
  updates: {
    title: 'Updates',
    blocks: [
      'The Controller reserves the right to amend this Cookie Policy at any time, giving appropriate notice on the site. The updated version will always be available on the dedicated page of the website.',
    ],
  },
}
