/**
 * Legal pages, from Figma "Legal — Privacy, Terms, Cookies" (115:522).
 * Privacy policy copy is from Figma. Terms and Cookie policy have no Figma
 * frame of their own, so their copy is placeholder written in the same voice.
 */

export type LegalDoc = {
  id: "privacy" | "terms" | "cookies";
  tab: string;
  title: [string, string];
  intro: string;
  updated: string;
  sections: { title: string; body: string[] }[];
  questions: { title: string; contact: string };
};

export const legalDocs: LegalDoc[] = [
  {
    id: "privacy",
    tab: "Privacy policy",
    title: ["Privacy ", "policy"],
    intro: "How we collect, use and protect your personal data when you stay with us, book online or visit this website.",
    updated: "Last updated 1 December 2026",
    sections: [
      {
        title: "Who we are",
        body: [
          "Marigold House ApS runs the hotel at Strandvej 12, 3000 Helsingør, Denmark (CVR 12 34 56 78). We are the data controller for the personal data described in this policy.",
          "If you have questions about how we handle your data, write to privacy@marigoldhouse.dk and our data protection lead will reply within five working days.",
        ],
      },
      {
        title: "What we collect",
        body: [
          "When you book, we collect your name, email address, phone number, arrival time, payment details and any requests you share with us, such as dietary needs or a special occasion.",
          "When you visit this website, we collect basic technical information like your browser type and the pages you view. We only use analytics cookies if you agree to them.",
        ],
      },
      {
        title: "How we use your data",
        body: [
          "We use your data to manage your booking, take payment, prepare your room and send you practical information before you arrive. With your permission, we also send a few seasonal newsletters a year.",
          "We never sell your data, and we never use it for automated decisions about you.",
        ],
      },
      {
        title: "Who we share it with",
        body: [
          "We share only what is needed with trusted partners: our booking and payment providers, and our email service. Each of them handles your data under a written agreement and within the EU or EEA.",
        ],
      },
      {
        title: "How long we keep it",
        body: [
          "We keep booking records for five years to meet Danish bookkeeping rules. Newsletter details are kept until you unsubscribe. Website data is deleted after 13 months.",
        ],
      },
      {
        title: "Your rights",
        body: [
          "You can ask to see, correct or delete your data, limit how we use it, or move it to another provider. You can also complain to Datatilsynet, the Danish Data Protection Agency.",
        ],
      },
      {
        title: "Cookies",
        body: ["We use a small number of cookies to keep the site working and, if you agree, to understand how it is used. The cookie policy explains each one."],
      },
      {
        title: "Contact us",
        body: ["Write to privacy@marigoldhouse.dk or call +45 49 00 00 00. You can also send a letter to Marigold House ApS, Strandvej 12, 3000 Helsingør, Denmark."],
      },
    ],
    questions: { title: "Questions about your data?", contact: "privacy@marigoldhouse.dk  ·  +45 49 00 00 00" },
  },
  {
    id: "terms",
    tab: "Terms & conditions",
    title: ["Terms & ", "conditions"],
    intro: "The terms that apply when you book a room, a treatment or a table with us, directly or through this website.",
    updated: "Last updated 1 December 2026",
    sections: [
      {
        title: "Your booking",
        body: [
          "A booking is confirmed once you receive a confirmation email with a booking reference. Please check the dates, room and guest names when it arrives.",
          "The main guest must be at least 18 years old and will be asked for photo ID at check-in.",
        ],
      },
      {
        title: "Prices and payment",
        body: [
          "Prices are per room per night and include VAT. The flexible rate is charged at check-in; the non-refundable rate is charged when you book.",
        ],
      },
      {
        title: "Changes and cancellation",
        body: [
          "Flexible bookings can be changed or cancelled for free up to 48 hours before arrival. After that, we charge the first night.",
          "Non-refundable bookings cannot be changed or refunded.",
        ],
      },
      {
        title: "Arrival and departure",
        body: ["Rooms are ready from 15:00 on the day you arrive and should be left by 11:00 on the day you leave, or 13:00 when late check-out is included."],
      },
      {
        title: "Treatments and dining",
        body: ["Treatments and tables can be cancelled for free until 24 hours before. Later cancellations and no-shows are charged in full."],
      },
      {
        title: "Contact us",
        body: ["Questions about these terms? Write to stay@marigoldhouse.dk or call +45 49 00 00 00."],
      },
    ],
    questions: { title: "Questions about your booking?", contact: "stay@marigoldhouse.dk  ·  +45 49 00 00 00" },
  },
  {
    id: "cookies",
    tab: "Cookie policy",
    title: ["Cookie ", "policy"],
    intro: "Which cookies this website uses, why we use them and how you can change your choice at any time.",
    updated: "Last updated 1 December 2026",
    sections: [
      {
        title: "What cookies are",
        body: ["Cookies are small text files a website stores in your browser. Some are needed for the site to work; others help us understand how it is used."],
      },
      {
        title: "Necessary cookies",
        body: ["These keep your booking in progress and remember your cookie choice. They are always on and expire when you close the browser, or after 12 months for your cookie choice."],
      },
      {
        title: "Analytics cookies",
        body: ["With your permission, we count visits and see which pages are most useful. The data is anonymous and deleted after 13 months."],
      },
      {
        title: "Changing your choice",
        body: ["You can change or withdraw your consent at any time from the cookie settings link at the bottom of every page, or by clearing cookies in your browser."],
      },
      {
        title: "Contact us",
        body: ["Questions about cookies? Write to privacy@marigoldhouse.dk."],
      },
    ],
    questions: { title: "Questions about cookies?", contact: "privacy@marigoldhouse.dk  ·  +45 49 00 00 00" },
  },
];
