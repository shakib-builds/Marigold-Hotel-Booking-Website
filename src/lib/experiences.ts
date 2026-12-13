/** Content for the three Experience pages, copied from Figma (Design page). */

type Link = { label: string; href: string };
type Img = { src: string; alt: string };
export type Heading = { label: string; title: [string, string] };

export type Feature = {
  heading: Heading;
  text: string;
  points: string[];
  cta: Link;
  image: Img;
  /** Small framed photo overlapping the main one; "right" sits at x400, "left" at x0. */
  inset?: Img & { side: "left" | "right" };
};

export type FormField = {
  id: string;
  label: string;
  options?: string[];
  selected?: number;
  noChevron?: boolean;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  error?: string;
  optional?: boolean;
  defaultValue?: string;
  multiline?: boolean;
};

export type EnquiryForm = { title: [string, string]; rows: FormField[][]; submit: string; note: string };

export type Experience = {
  crumb: string;
  metaTitle: string;
  hero: { image: string; alt: string; label: string; title: [string, string]; text: string; primary: Link; secondary: Link };
  numbers: { value: string; label: string }[];
  intro: { heading: Heading; text: string };
  list: { heading: Heading; text: string; items: { title: string; text: string; meta: string }[] };
  features: [Feature, Feature];
  prices: {
    label: string;
    heading: [string, string];
    groups: { title: string; items: { name: string; note: string; price: string; meta: string }[] }[];
  };
  gallery: { label: string; heading: [string, string]; images: Img[] };
  plan: { heading: Heading; facts: { label: string; value: string }[]; form: EnquiryForm };
};

const book = "#book";
const menu = "#menu";

const nameField: FormField = { id: "name", label: "Full name", placeholder: "Your name", autoComplete: "name", error: "Please enter your name." };
const contactField: FormField = {
  id: "contact",
  label: "Email or phone",
  placeholder: "you@example.com",
  autoComplete: "email",
  error: "Please add an email or phone number.",
};
const decDays = ["Fri, 18 Dec", "Sat, 19 Dec", "Sun, 20 Dec", "Mon, 21 Dec", "Tue, 22 Dec", "Wed, 23 Dec"];

export const wellness: Experience = {
  crumb: "Wellness",
  metaTitle: "Wellness & Pool Club — Marigold House",
  hero: {
    image: "/images/wellness-hero.jpg",
    alt: "A guest resting on a lounger beside the turquoise pool",
    label: "(02) Wellness & Pool Club",
    title: ["Wellness with ", "a view"],
    text: "A heated pool, Nordic heat rooms and six treatment rooms, all facing the Øresund. Free for hotel guests, every day.",
    primary: { label: "Book a treatment", href: book },
    secondary: { label: "See the spa menu", href: menu },
  },
  numbers: [
    { value: "18 m", label: "Heated pool, 29 °C" },
    { value: "3", label: "Heat rooms: sauna, steam, infrared" },
    { value: "6", label: "Treatment rooms" },
    { value: "07–21", label: "Open daily, all year" },
  ],
  intro: {
    heading: { label: "(01) The Pool Club", title: ["Built around", "the view"] },
    text: "Our pool club sits on the lower floor of the old house, with tall windows facing the strait. Come for a swim before breakfast, follow the heat-and-cold circuit in the afternoon, or book a treatment and let the day go quiet.",
  },
  list: {
    heading: { label: "(02) The Ritual", title: ["The Marigold", "circuit"] },
    text: "A simple ritual in five steps. Allow about two hours, and repeat heat and cold as often as you like.",
    items: [
      { title: "Swim", text: "Warm up with a few slow lengths in the 29 °C pool.", meta: "15 min" },
      { title: "Sauna", text: "Finnish sauna at 85 °C, with a window onto the cypress garden.", meta: "10–15 min" },
      { title: "Cold plunge", text: "A quick dip in 8 °C water — or the strait itself in summer.", meta: "1 min" },
      { title: "Steam", text: "Eucalyptus steam to open the lungs and soften the skin.", meta: "10 min" },
      { title: "Rest", text: "Loungers, herbal tea and a view of the water. Don’t skip this one.", meta: "20 min +" },
    ],
  },
  features: [
    {
      heading: { label: "(02) Treatments", title: ["Treatments", "by hand"] },
      text: "Our therapists work with organic Nordic oils, seaweed and warm stones. Every treatment starts with a short consultation and ends with time to rest.",
      points: ["Massage, facial and body treatments", "Couples treatments in a double room", "Products from small Scandinavian makers"],
      cta: { label: "Book a treatment", href: book },
      image: { src: "/images/wellness-treatments.jpg", alt: "A calm treatment room with a massage table by the window" },
    },
    {
      heading: { label: "(03) Heat & Cold", title: ["The Nordic way", "to unwind"] },
      text: "Alternating heat and cold is part of everyday life in Denmark. It boosts circulation, helps you sleep and leaves you oddly calm.",
      points: ["Finnish sauna, steam and infrared room", "Indoor cold plunge, sea dips May–September", "Guided sauna ritual every Saturday at 17:00"],
      cta: { label: "Plan your visit", href: book },
      image: { src: "/images/wellness-nordic.jpg", alt: "A wood-lined sauna with a stove and stacked logs" },
      inset: { src: "/images/wellness-nordic-inset.jpg", alt: "A winter swimmer in an ice hole", side: "left" },
    },
  ],
  prices: {
    label: "(04) Spa menu",
    heading: ["Treatments", "& prices"],
    groups: [
      {
        title: "Massage",
        items: [
          { name: "Signature Marigold", note: "Warm oil and stones", price: "$120", meta: "75 min" },
          { name: "Deep tissue", note: "Back, neck and shoulders", price: "$95", meta: "50 min" },
          { name: "Express back", note: "Perfect after a long swim", price: "$55", meta: "25 min" },
        ],
      },
      {
        title: "Face & body",
        items: [
          { name: "Nordic facial", note: "Cleanse, mask and massage", price: "$105", meta: "60 min" },
          { name: "Sea-salt scrub", note: "With a rich body balm", price: "$85", meta: "45 min" },
          { name: "Seaweed wrap", note: "Detox and deep hydration", price: "$90", meta: "50 min" },
        ],
      },
      {
        title: "Rituals & passes",
        items: [
          { name: "Couples ritual", note: "Side by side, then sauna", price: "$240", meta: "90 min" },
          { name: "Half-day spa", note: "Circuit, massage & lunch", price: "$210", meta: "4 hours" },
          { name: "Day pass", note: "Pool & circuit for visitors", price: "$45", meta: "Weekdays" },
        ],
      },
    ],
  },
  gallery: {
    label: "(05) A look around",
    heading: ["Quiet ", "hours"],
    images: [
      { src: "/images/wellness-gallery-1.jpg", alt: "Rolled towels and candles" },
      { src: "/images/wellness-gallery-2.jpg", alt: "A guest in a robe relaxing on the terrace" },
      { src: "/images/wellness-gallery-3.jpg", alt: "Stacked massage stones" },
    ],
  },
  plan: {
    heading: { label: "(06) Plan your visit", title: ["Before", "you come"] },
    facts: [
      { label: "Opening hours", value: "Daily 07:00–21:00 · treatments 10:00–19:00" },
      { label: "Age", value: "Heat rooms 16+ · children in the pool until 17:00" },
      { label: "What to bring", value: "Just swimwear — robes, towels and slippers are ready" },
      { label: "Arrival", value: "15 minutes before your treatment" },
      { label: "Cancellation", value: "Free until 24 hours before" },
    ],
    form: {
      title: ["Book a ", "treatment"],
      rows: [
        [
          {
            id: "treatment",
            label: "Treatment",
            options: [
              "Signature Marigold massage",
              "Deep tissue massage",
              "Express back massage",
              "Nordic facial",
              "Sea-salt scrub",
              "Seaweed wrap",
              "Couples ritual",
              "Half-day spa",
              "Day pass",
            ],
          },
        ],
        [
          { id: "date", label: "Date", options: decDays, selected: 1 },
          { id: "time", label: "Time", options: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"], selected: 5 },
        ],
        [
          { id: "guests", label: "Guests", options: ["1 person", "2 people"] },
          { id: "staying", label: "Staying with us?", options: ["Yes — room 214", "No, visiting for the day"], noChevron: true },
        ],
        [nameField],
        [contactField],
      ],
      submit: "Request booking",
      note: "We’ll confirm by email within two hours.",
    },
  },
};

export const dining: Experience = {
  crumb: "Dining",
  metaTitle: "Dining — Marigold House",
  hero: {
    image: "/images/dining-hero.jpg",
    alt: "A candlelit table set for dinner",
    label: "(03) Dining",
    title: ["Dining at ", "Marigold"],
    text: "A seasonal Nordic kitchen, a wine cellar and a terrace bar — breakfast on the veranda, dinner by candlelight.",
    primary: { label: "Reserve a table", href: book },
    secondary: { label: "View the menus", href: menu },
  },
  numbers: [
    { value: "3", label: "Places to eat and drink" },
    { value: "07–24", label: "Open every day" },
    { value: "40 km", label: "Most produce grown within" },
    { value: "300+", label: "Wines in the cellar" },
  ],
  intro: {
    heading: { label: "(01) The Kitchen", title: ["Cooked with", "the seasons"] },
    text: "Our head chef writes the menu around what arrives each morning: fish landed in Helsingør, vegetables from farms on the north coast and bread from our own oven. Nothing complicated — just good produce, cooked with care and served with a view.",
  },
  list: {
    heading: { label: "(02) A day at the table", title: ["From first coffee", "to last glass"] },
    text: "Five ways to eat and drink with us, whether you are staying the night or just passing by.",
    items: [
      { title: "Breakfast", text: "Bread from our oven, local cheese, eggs as you like them.", meta: "07:00–10:30" },
      { title: "Lunch", text: "Light plates and salads on the terrace, Friday to Sunday.", meta: "12:00–15:00" },
      { title: "Afternoon", text: "Coffee, cardamom buns and cake in the lounge.", meta: "15:00–17:00" },
      { title: "Dinner", text: "Tasting menu or à la carte in the restaurant, Tuesday to Saturday.", meta: "18:00–22:00" },
      { title: "The bar", text: "Natural wines, cocktails and small plates by the water.", meta: "Until 24:00" },
    ],
  },
  features: [
    {
      heading: { label: "(03) The Restaurant", title: ["Dinner by", "candlelight"] },
      text: "Twelve tables, a long window onto the strait and a menu that changes with the week. Choose five courses and let the kitchen decide, or order à la carte.",
      points: ["Five-course tasting menu or à la carte", "Fish from the strait, vegetables from local farms", "A vegetarian menu every evening"],
      cta: { label: "Reserve a table", href: book },
      image: { src: "/images/dining-dinner.jpg", alt: "The restaurant set for dinner by the window" },
      inset: { src: "/images/dining-dinner-inset.jpg", alt: "A plated course from the tasting menu", side: "right" },
    },
    {
      heading: { label: "(04) Cellar & Bar", title: ["A cellar worth", "the stairs"] },
      text: "Our sommelier keeps over 300 labels in the old stone cellar, many from small growers in France, Italy and Germany. Upstairs, the terrace bar pours until midnight.",
      points: ["Wine pairing with every tasting menu", "Cellar tastings on Thursdays at 17:00", "Cocktails and small plates on the terrace"],
      cta: { label: "See the wine list", href: menu },
      image: { src: "/images/dining-cellar.jpg", alt: "Bottles racked in the stone wine cellar" },
      inset: { src: "/images/dining-cellar-inset.jpg", alt: "A glass of wine poured at the bar", side: "left" },
    },
  ],
  prices: {
    label: "(05) Menus",
    heading: ["Menus", "& prices"],
    groups: [
      {
        title: "Starters",
        items: [
          { name: "Cured salmon", note: "Dill, rye crisp, cucumber", price: "$18", meta: "Starter" },
          { name: "Oysters from the strait", note: "Six, apple and shallot", price: "$24", meta: "Starter" },
          { name: "Beetroot tartare", note: "Horseradish cream, cress", price: "$16", meta: "Vegetarian" },
        ],
      },
      {
        title: "Mains",
        items: [
          { name: "Baked cod", note: "Brown butter, potatoes", price: "$38", meta: "Main" },
          { name: "Slow-roast lamb", note: "Root vegetables, thyme", price: "$42", meta: "Main" },
          { name: "Five-course tasting", note: "Wine pairing +$65", price: "$95", meta: "Dinner" },
        ],
      },
      {
        title: "Desserts & drinks",
        items: [
          { name: "Rhubarb & cream", note: "Oat crumble, vanilla", price: "$14", meta: "Dessert" },
          { name: "Danish cheeses", note: "Crispbread, honey", price: "$18", meta: "To share" },
          { name: "Glass of wine", note: "From the cellar list", price: "$12", meta: "From" },
        ],
      },
    ],
  },
  gallery: {
    label: "(06) A look around",
    heading: ["At ", "the table"],
    images: [
      { src: "/images/dining-gallery-1.jpg", alt: "A dish from the kitchen" },
      { src: "/images/dining-gallery-2.jpg", alt: "The dining room" },
      { src: "/images/dining-gallery-3.jpg", alt: "Drinks at the bar" },
    ],
  },
  plan: {
    heading: { label: "(07) Reservations", title: ["Good to", "know"] },
    facts: [
      { label: "Breakfast", value: "Daily 07:00–10:30 · included for hotel guests" },
      { label: "Dinner", value: "Tue–Sat 18:00–22:00 · last seating 21:00" },
      { label: "Dress code", value: "Smart casual" },
      { label: "Dietary needs", value: "Tell us when you book — we’ll plan around you" },
      { label: "Groups", value: "Tables for 10 or more on request" },
    ],
    form: {
      title: ["Reserve a ", "table"],
      rows: [
        [
          { id: "date", label: "Date", options: decDays },
          { id: "time", label: "Time", options: ["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"], selected: 3 },
        ],
        [
          { id: "guests", label: "Guests", options: ["1 person", "2 people", "3 people", "4 people", "5 people", "6 people"], selected: 1 },
          { id: "menu", label: "Menu", options: ["Tasting menu", "À la carte", "Vegetarian menu"] },
        ],
        [nameField],
        [contactField],
      ],
      submit: "Request a table",
      note: "We’ll confirm by email within two hours.",
    },
  },
};

export const meetings: Experience = {
  crumb: "Meetings & Events",
  metaTitle: "Meetings & Events — Marigold House",
  hero: {
    image: "/images/meetings-hero.jpg",
    alt: "A long table set for an event, with daylight from the sea",
    label: "(04) Meetings & Events",
    title: ["Meetings & ", "Events"],
    text: "Six daylight rooms by the water for board meetings, offsites, weddings and private dinners — from 10 to 240 guests.",
    primary: { label: "Request a quote", href: book },
    secondary: { label: "Download brochure", href: menu },
  },
  numbers: [
    { value: "6", label: "Meeting and event rooms" },
    { value: "240", label: "Guests in our largest room" },
    { value: "46", label: "Rooms for overnight guests" },
    { value: "1", label: "Dedicated event host" },
  ],
  intro: {
    heading: { label: "(01) Events at Marigold", title: ["One house,", "every occasion"] },
    text: "From a quiet board meeting to a wedding for 200, our event team takes care of the details: the room, the menu, the music and where everyone sleeps. You just bring the guests.",
  },
  list: {
    heading: { label: "(02) Our spaces", title: ["Rooms for", "every size"] },
    text: "All rooms have daylight, AV and fast Wi-Fi. Capacities shown are for theatre layout.",
    items: [
      { title: "The Strait Room", text: "Floor-to-ceiling windows on the sea; our largest space.", meta: "240 guests" },
      { title: "Garden Salon", text: "Bright and quiet, opening onto the cypress garden.", meta: "60 guests" },
      { title: "The Library", text: "A board table, a fireplace and walls of books.", meta: "16 guests" },
      { title: "The Veranda", text: "Covered terrace for receptions and summer dinners.", meta: "120 guests" },
      { title: "Studios 1 & 2", text: "Two breakout rooms that open into one.", meta: "30 each" },
    ],
  },
  features: [
    {
      heading: { label: "(03) Meetings & Offsites", title: ["Work that feels", "like a break"] },
      text: "Natural light, good coffee and a walk by the water between sessions. We set up the room, plan the breaks and keep everything running, so your team can focus.",
      points: ["Projector, screens, microphones and video calls", "Coffee breaks and lunch from our own kitchen", "Team activities: sea kayaking, guided walks, sauna"],
      cta: { label: "Plan a meeting", href: book },
      image: { src: "/images/meetings-work-vaulted.jpg", alt: "A bright vaulted meeting room with long wooden tables" },
    },
    {
      heading: { label: "(04) Weddings & Celebrations", title: ["Celebrate", "by the sea"] },
      text: "Say yes in the garden, raise a glass on the veranda and dance in the Strait Room. Our host plans the day with you, from the first visit to the last song.",
      points: ["Garden ceremonies and terrace receptions", "Menus designed with our head chef", "Rooms for your guests at a group rate"],
      cta: { label: "Plan a celebration", href: book },
      image: { src: "/images/meetings-celebrate-table.jpg", alt: "A long candlelit table under string lights" },
      inset: { src: "/images/meetings-celebrate-inset.jpg", alt: "Flowers on a reception table", side: "left" },
    },
  ],
  prices: {
    label: "(05) Packages",
    heading: ["Packages", "& prices"],
    groups: [
      {
        title: "Meetings",
        items: [
          { name: "Half-day meeting", note: "Room, coffee break, lunch", price: "$65 pp", meta: "4 hours" },
          { name: "Full-day meeting", note: "Room, two breaks, lunch", price: "$95 pp", meta: "8 hours" },
          { name: "Residential", note: "Full day, room and dinner", price: "$320 pp", meta: "24 hours" },
        ],
      },
      {
        title: "Celebrations",
        items: [
          { name: "Private dinner", note: "Three courses, wine pairing", price: "$110 pp", meta: "Evening" },
          { name: "Wedding reception", note: "Canapés, dinner and bar", price: "From $180 pp", meta: "Full evening" },
          { name: "Garden ceremony", note: "Chairs, flowers and sound", price: "$1,500", meta: "1 hour" },
        ],
      },
      {
        title: "Add-ons",
        items: [
          { name: "Coffee & pastries", note: "Mid-morning or afternoon", price: "$12 pp", meta: "Per break" },
          { name: "Team activity", note: "Kayaking or a guided walk", price: "$45 pp", meta: "2 hours" },
          { name: "Late bar", note: "Open bar until 02:00", price: "$600", meta: "Per hour" },
        ],
      },
    ],
  },
  gallery: {
    label: "(06) Set the scene",
    heading: ["Set the ", "scene"],
    images: [
      { src: "/images/meetings-gallery-1.jpg", alt: "An event table detail" },
      { src: "/images/meetings-gallery-2.jpg", alt: "The Strait Room set for an event" },
      { src: "/images/meetings-gallery-3.jpg", alt: "Guests at a reception" },
    ],
  },
  plan: {
    heading: { label: "(07) Plan your event", title: ["Tell us about", "your event"] },
    facts: [
      { label: "Event team", value: "events@marigoldhouse.dk" },
      { label: "Phone", value: "+45 49 00 00 10" },
      { label: "Response", value: "Within one working day" },
      { label: "Site visits", value: "Weekdays, by appointment" },
      { label: "Access", value: "Step-free access to every event room" },
    ],
    form: {
      title: ["Request a ", "quote"],
      rows: [
        [
          { id: "type", label: "Event type", options: ["Team offsite", "Board meeting", "Conference", "Wedding", "Private dinner", "Other celebration"] },
          { id: "date", label: "Date", options: ["12 Mar 2027", "19 Mar 2027", "26 Mar 2027", "Flexible"] },
        ],
        [
          { id: "guests", label: "Guests", options: ["10 people", "20 people", "40 people", "60 people", "120 people", "240 people"], selected: 2 },
          { id: "rooms", label: "Overnight rooms", options: ["No rooms", "10 rooms", "20 rooms", "30 rooms", "46 rooms"], selected: 2 },
        ],
        [{ ...nameField, label: "Name & company", placeholder: "Your name, company", autoComplete: "organization" }],
        [{ ...contactField, label: "Email", type: "email", error: "Please enter your email." }],
      ],
      submit: "Send enquiry",
      note: "Our event team replies within one working day.",
    },
  },
};
