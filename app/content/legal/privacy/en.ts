import type { PrivacySections } from './sections'

/** Traduction du texte italien, à faire relire par le festival. */
export const privacyEn: PrivacySections = {
  controller: {
    title: 'Data controller',
    blocks: [
      'The controller of personal data is:',
      {
        rows: [
          ['Association', 'DESTINATION WEST AFRICA APS'],
          [
            'Address',
            'Viale Caduti Guerra di Liberazione n. 312 – 00128 Rome, Italy',
          ],
          ['Italian tax code', '97616810582'],
          ['VAT number', '14538581001'],
          ['Email', 'info@akwabafestival.it'],
          ['Website', 'www.akwabafestival.it'],
        ],
      },
      'The Akwaba Festival was founded on the initiative of N’Guessan Ettien and Asukani Bondo Symphorien.',
    ],
  },
  data: {
    title: 'Data collected and purposes',
    blocks: [
      { heading: '2.1 Browsing data' },
      'In the course of their normal operation, the computer systems and software that run the website acquire some personal data whose transmission is implicit in the use of Internet communication protocols (IP addresses, browser type, operating system, etc.). This data is processed for anonymous statistical purposes and to check that the site is working correctly.',
      {
        label: 'Legal basis:',
        text: 'legitimate interest of the controller (Art. 6(1)(f) GDPR).',
      },
      { heading: '2.2 Data provided voluntarily – Ticket purchases' },
      'When tickets for the Akwaba Festival event are purchased through the WooCommerce system built into the site, the following data is collected:',
      {
        list: [
          'First and last name;',
          'Email address;',
          'Billing details (address, city, postcode, country);',
          'Payment details (handled directly by Stripe, PCI-DSS compliant).',
        ],
      },
      {
        label: 'Purpose:',
        text: 'order management, ticket issue, communications about the purchase made.',
      },
      {
        label: 'Legal basis:',
        text: 'performance of the contract (Art. 6(1)(b) GDPR).',
      },
      { heading: '2.3 Data provided voluntarily – Contact forms' },
      'Through the contact form (Contact Form 7), we collect the name, email address and content of the message sent.',
      { label: 'Purpose:', text: 'replying to users’ requests.' },
      {
        label: 'Legal basis:',
        text: 'consent of the data subject (Art. 6(1)(a) GDPR) and legitimate interest.',
      },
      { heading: '2.4 Photos and videos during the event' },
      {
        notice: [
          {
            label: 'IMPORTANT NOTICE:',
            text: 'During the Akwaba Festival event, photos and videos may be taken by the organisers or by operators authorised by them.',
          },
          'Anyone who buys a ticket for the event consents, under Art. 6(1)(a) and Art. 9 GDPR where applicable, to being photographed or filmed and to the use of their image for promotional and information purposes. The images and videos may be published and distributed through:',
          {
            list: [
              'The website www.akwabafestival.it;',
              'The association’s official social media channels (Facebook, Instagram and others);',
              'Printed and digital advertising material relating to the event.',
            ],
          },
          'Consent is given at the time of buying the ticket. Anyone who does not wish to be photographed or filmed must tell the organisers before or during the event. Data subjects may withdraw their consent at any time by contacting the controller, without affecting the lawfulness of processing carried out before the withdrawal.',
        ],
      },
    ],
  },
  processing: {
    title: 'How data is processed',
    blocks: [
      'Personal data is processed by electronic and/or paper means, with organisational methods and logic strictly related to the stated purposes, and in a way that guarantees its security and confidentiality, in accordance with Arts. 25 and 32 GDPR.',
      'Processing is carried out by staff specifically appointed by the controller and by any processors appointed under Art. 28 GDPR.',
    ],
  },
  recipients: {
    title: 'Processors and recipients',
    blocks: [
      'The data may be disclosed to the following third parties, who act as processors under Art. 28 GDPR:',
      {
        rows: [
          [
            'Stripe Payments Europe, Ltd.',
            'online payments through a secure, PCI-DSS compliant gateway;',
          ],
          ['Hosting provider (Aruba S.p.A.)', 'website hosting services;'],
          ['Google LLC (through Site Kit)', 'statistical analysis of visits;'],
          ['WP Mail SMTP / email provider', 'transactional communications.'],
        ],
      },
      'The data will not be disclosed without authorisation or passed on to third parties for commercial purposes without the consent of the data subject.',
    ],
  },
  transfers: {
    title: 'Transfer of data to third countries',
    blocks: [
      'Some of the providers listed above (e.g. Google LLC, Stripe) are based in the United States of America or in other non-EU countries. Data is transferred in accordance with the safeguards set out in Arts. 45 et seq. GDPR (adequacy decisions, standard contractual clauses). For further information, please contact the controller.',
    ],
  },
  retention: {
    title: 'Data retention',
    blocks: [
      'Personal data will be kept for the time strictly necessary for the purposes for which it was collected:',
      {
        rows: [
          [
            'Purchase data',
            '10 years for tax and accounting purposes, as required by law;',
          ],
          [
            'Contact form data',
            'until the request has been dealt with and for a maximum of 24 months;',
          ],
          [
            'Browsing data',
            'current session or a maximum of 12 months in anonymous form;',
          ],
          [
            'Photos and videos',
            'kept for the entire duration of the association’s promotional activities, unless consent is withdrawn.',
          ],
        ],
      },
    ],
  },
  rights: {
    title: 'Rights of data subjects',
    blocks: [
      'Under Arts. 15-22 GDPR, data subjects may exercise the following rights:',
      {
        list: [
          'Right of access to their personal data (Art. 15);',
          'Right to rectification of inaccurate data (Art. 16);',
          'Right to erasure (“right to be forgotten”) (Art. 17);',
          'Right to restriction of processing (Art. 18);',
          'Right to data portability (Art. 20);',
          'Right to object to processing (Art. 21);',
          'Right to withdraw consent at any time, without affecting the lawfulness of processing based on consent given before the withdrawal (Art. 7(3)).',
        ],
      },
      'To exercise these rights, or for any information about the processing of personal data, data subjects may contact the controller by email at info@akwabafestival.it or at the postal address given above.',
      'Data subjects also have the right to lodge a complaint with the Italian data protection authority (Garante Privacy), based at Piazza Venezia n. 11 – 00187 Rome, website: www.garanteprivacy.it.',
    ],
  },
  security: {
    title: 'Data security',
    blocks: [
      'The controller adopts appropriate technical and organisational measures to ensure a level of security appropriate to the risk, under Art. 32 GDPR. The site uses the Really Simple Security plugin to protect the WordPress infrastructure and the HTTPS protocol to encrypt communications.',
    ],
  },
  updates: {
    title: 'Updates',
    blocks: [
      'This Privacy Policy may be updated at any time. The updated version will be published on the site with its revision date. Please check this page regularly.',
    ],
  },
}
