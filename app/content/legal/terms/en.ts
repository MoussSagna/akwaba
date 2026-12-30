import type { TermsSections } from './sections'

/** Traduction du texte italien, à faire relire par le festival. */
export const termsEn: TermsSections = {
  seller: {
    title: 'Seller details',
    blocks: [
      'This document sets out the terms and conditions for the sale of tickets for the Akwaba Festival, managed by:',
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
      'The Akwaba Festival is a cultural event dedicated to African dance (Coupé Décalé, Ndombolo, Azonto, Amapiano, Kuduro, Afro Mbokalisation), organised by the association DESTINATION WEST AFRICA APS, founded on the initiative of N’Guessan Ettien and Asukani Bondo Symphorien.',
    ],
  },
  scope: {
    title: 'Scope',
    blocks: [
      'These General Terms and Conditions of Sale apply to all purchases made through the website www.akwabafestival.it, and in particular to the purchase of tickets to take part in the Akwaba Festival event.',
      'At present, the site only allows the purchase of tickets for the event. A shop for official merchandise may be opened in the future and will be governed by specific conditions.',
      'Accessing the site and placing an order imply full acceptance of these General Terms and Conditions of Sale, and of the site’s Privacy Policy and Cookie Policy.',
    ],
  },
  purchase: {
    title: 'How to buy',
    blocks: [
      'Purchases on the website www.akwabafestival.it are managed through the WooCommerce e-commerce platform. To complete a purchase, the user must:',
      {
        list: [
          'Select the desired ticket and quantity;',
          'Proceed to the cart and checkout;',
          'Enter their billing and/or contact details;',
          'Choose an available payment method;',
          'Confirm the order.',
        ],
      },
      'The order is considered complete and binding when the system confirms payment. The user will receive an order confirmation email containing a summary of the purchase and the tickets bought.',
    ],
  },
  payment: {
    title: 'Prices and payment',
    blocks: [
      'Ticket prices are shown on the site in euros (EUR) and include VAT where applicable. The Seller reserves the right to change prices at any time; changes will not affect orders already confirmed.',
      { heading: '4.1 Payment methods' },
      'All payments are processed securely through the Stripe payment gateway, a PCI-DSS certified service that guarantees the security of transactions. The accepted payment methods are:',
      {
        list: [
          'Credit or debit card (Visa, Mastercard, American Express);',
          'Prepaid cards compatible with the networks listed above;',
          'Any other methods enabled through Stripe (e.g. PayPal, where activated).',
        ],
      },
      'Card details are never sent to the Seller’s servers but are handled directly by Stripe in accordance with international security standards.',
    ],
  },
  delivery: {
    title: 'Ticket delivery',
    blocks: [
      'Tickets are delivered in digital (electronic) format to the email address provided at the time of purchase. The ticket will contain a unique access code that will be checked at the entrance to the event.',
      'The Seller is not responsible for failure to receive the confirmation email caused by errors in the email address entered by the user, by spam filters or by technical problems attributable to the user’s email provider.',
      'If the ticket is not received within 24 hours of purchase, the user is asked to contact the organisers at info@akwabafestival.it.',
    ],
  },
  refunds: {
    title: 'Refund policy',
    blocks: [
      {
        notice: [
          {
            label: 'IMPORTANT – NO REFUND POLICY:',
            text: 'Tickets purchased for the Akwaba Festival event are non-refundable. By making the purchase, the user expressly and unreservedly accepts this no refund policy.',
          },
        ],
      },
      'Tickets are issued in the holder’s name and may not be transferred to third parties, unless otherwise indicated by the organisers.',
      'If the event is cancelled or postponed by the organisers, the Seller reserves the right to consider, at its own discretion, any partial or full refunds or the validity of the ticket for the new date, and will inform buyers by email.',
      'Users are informed that, under Art. 59(1)(n) of Italian Legislative Decree 206/2005 (Consumer Code), the right of withdrawal does not apply to contracts for the supply of services related to leisure activities if the contract provides for a specific date or period of performance (events, shows, sporting events and the like). The purchase of tickets for the Akwaba Festival event falls within this exception.',
    ],
  },
  filming: {
    title: 'Photos and videos during the event',
    blocks: [
      'During the Akwaba Festival event, photos and videos may be taken by the organisers or by persons authorised by them.',
      'By buying a ticket, the user agrees and consents to being photographed or filmed during the event. The images and videos may be used by the association DESTINATION WEST AFRICA APS for promotional, information and communication purposes, and may be published on:',
      {
        list: [
          'The official website www.akwabafestival.it;',
          'The association’s official social media channels;',
          'Printed and digital promotional material.',
        ],
      },
      'Any participant who does not wish to be photographed or filmed must tell the organisers before the event begins. To request the removal of images already published, please contact the Seller at info@akwabafestival.it.',
    ],
  },
  medical: {
    title: 'Buyer’s declarations – Medical certificate',
    blocks: [
      'The Akwaba Festival involves active participation in physical, sporting and performance activities. By buying a ticket, the user expressly declares:',
      {
        list: [
          'that they hold a valid medical certificate, for non-competitive or competitive sport, suitable for taking part in physical, sporting or performance activities;',
          'that they release the organisers of the Akwaba Festival, scheduled in Reggio Emilia on 24 and 25 October 2026, from any liability for any injuries resulting from the absence of this medical certificate;',
          'that they are aware that at least a medical certificate for non-competitive sport is required to take part in the event;',
          'that they also release the organisers of the Akwaba Festival from any liability for any injuries or damage occurring during the activities, even if unrelated to holding or lacking the medical certificate.',
        ],
      },
      'The organisers reserve the right to refuse access to the activities to anyone unable to show a valid medical certificate. In that case, no ticket refund is due.',
    ],
  },
  liability: {
    title: 'Liability',
    blocks: [
      'The Seller is not liable for:',
      {
        list: [
          'Injury to persons or damage to property occurring during the event, except in cases of wilful misconduct or gross negligence by the organisers;',
          'Inability to access the event caused by user behaviour contrary to the event rules;',
          'Loss or theft of the electronic ticket by the buyer.',
        ],
      },
      'The organisers reserve the right to refuse entry to, or remove from the event, participants whose behaviour is contrary to the law, public order or the internal rules of the event, without any right to a refund.',
    ],
  },
  entry: {
    title: 'Security and entry checks',
    blocks: [
      'The organisers reserve the right to carry out checks at the entrance to the event in accordance with the applicable security rules. Participants must show their digital ticket (on a smartphone or printed) at the entrance. Entry may be refused if a ticket is duplicated or counterfeit.',
    ],
  },
  law: {
    title: 'Governing law and jurisdiction',
    blocks: [
      'These General Terms and Conditions of Sale are governed by Italian law. Any dispute relating to the interpretation, performance or validity of this contract falls under the jurisdiction of the Court of Rome, unless otherwise provided by mandatory law applicable to consumers resident in the European Union.',
      'In the event of a dispute, the user may also use the alternative dispute resolution procedure (ODR – Online Dispute Resolution) through the European platform available at: https://ec.europa.eu/consumers/odr.',
    ],
  },
  changes: {
    title: 'Changes to the terms',
    blocks: [
      'The Seller reserves the right to amend these General Terms and Conditions of Sale at any time. Changes take effect on the date they are published on the site. Orders already confirmed are subject to the terms in force at the time of purchase.',
    ],
  },
  help: {
    title: 'Contact',
    blocks: [
      'For any information, clarification or complaint, the user may contact the organisers:',
      {
        rows: [
          ['Email', 'info@akwabafestival.it'],
          [
            'Post',
            'DESTINATION WEST AFRICA APS, Viale Caduti Guerra di Liberazione n. 312 – 00128 Rome, Italy',
          ],
        ],
      },
    ],
  },
}
