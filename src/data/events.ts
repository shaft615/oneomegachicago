/**
 * Events data — single source of truth for the calendar, /events page,
 * and homepage featured-event banner.
 *
 * MAINTENANCE WORKFLOW (Path B — Foundation-curated):
 *   1. A chapter submits via /events/submit → Formspree notifies the
 *      Foundation events inbox.
 *   2. The Foundation reviews the submission and adds an entry to the
 *      `events` array below.
 *   3. Commit + push → Vercel auto-deploys → event appears on the calendar.
 *
 * DATE FORMAT — `start` and `end` are ISO 8601 strings WITH timezone offset:
 *   - Central Daylight Time (CDT, ~Mar–Nov):  "2026-06-20T07:00:00-05:00"
 *   - Central Standard Time (CST, ~Nov–Mar):  "2026-12-15T18:00:00-06:00"
 *
 * HOST CHAPTER — set `hostChapter` to the chapter's designation
 *   (e.g. "ΧΛΛ", "AKK") for chapter events; leave undefined for Foundation-
 *   wide events. The calendar shows the designation as a badge on each entry.
 *
 * RECURRING EVENTS — `recurrence` is a free-form label ("Quarterly",
 *   "Monthly · 1st Saturday", "Annual · June"). The calendar shows only
 *   the explicit `start` instance; create separate entries for each
 *   occurrence you want visible on the grid.
 */

export type EventStatus = "upcoming" | "past";

export interface Event {
  id: string;
  title: string;
  host: string;
  category: string;
  /** ISO 8601 datetime with timezone offset — REQUIRED for calendar positioning */
  start: string;
  /** Optional end datetime (ISO 8601 with offset). If omitted, event is treated as starting at `start` only. */
  end?: string;
  /** Chapter designation badge (e.g. "ΧΛΛ", "AKK"); undefined for Foundation events */
  hostChapter?: string;
  /** Free-form recurrence label, e.g. "Quarterly", "Monthly · 1st Saturday" */
  recurrence?: string;
  /** Registration / RSVP / external link URL */
  link?: string;
  /** Optional secondary external URL rendered as an additional outline button next to `link` (e.g. event website alongside a ticketing link) */
  secondaryLink?: string;
  /** Button label for the secondary link, defaults to "Event Website" */
  secondaryLinkLabel?: string;
  /** External URL to buy official event merchandise (e.g. a t-shirt); renders an extra outline CTA on the full event card */
  merchHref?: string;
  /** Button label for the merch CTA, defaults to "Shop Official Merch" */
  merchLabel?: string;
  /** Anchor link (e.g. "#register") for an in-page registration form below the card; renders a "Register below ↓" CTA in the full event card */
  registerHref?: string;
  /** Extra YYYY-MM-DD dates on which to surface this event on the calendar grid, in addition to its `start` date. Useful for multi-day drives with non-contiguous or distinct daily windows so a single event entry shows up on every relevant calendar cell without fragmenting the data into separate entries. */
  additionalCalendarDates?: string[];
  /** External URL for a nomination/application form (e.g. Father of the Year); renders an extra solid-purple CTA on the full event card */
  nominationHref?: string;
  /** Button label for the nomination CTA, defaults to "Nominate" */
  nominationLabel?: string;
  /** Display label for the date, e.g. "Friday, June 20, 2025" */
  dateLabel: string;
  /** Display label for the time window, optional */
  timeLabel?: string;
  location: string;
  /** Body paragraphs for the event detail card */
  description: string[];
  /** Flyer image path (under /public) */
  flyer?: string;
  /** Optional second flyer image (e.g. the program / back side); rendered stacked beneath the main flyer */
  flyerBack?: string;
  /** Single-line emphasized callout shown as a banner on the card */
  callout?: string;
  /** Event sponsors — rendered as a "thank you to our sponsors" logo strip on the full event card */
  sponsors?: { name: string; logo: string; url?: string }[];
  /** Heading for the sponsors strip, defaults to "Thank you to our sponsors" */
  sponsorsLabel?: string;
  /** Free-text registration note */
  registration?: string;
  status: EventStatus;
  /** Feature flag — at most one featured upcoming event surfaces on the home page and at the top of /events */
  featured?: boolean;
}

// Sponsors of the 3rd Annual Father's Day CookOwt & Black Men's Wellness Day.
// Logos live in /public/events/sponsors. Ordered national presenting →
// supporting → community partners; the sponsor wall renders them in this order.
// Add a `url` to make a logo clickable (we only have Habilitative's so far).
const fathersDayCookOwtSponsors: NonNullable<Event["sponsors"]> = [
  { name: "Dexcom", logo: "/events/sponsors/dexcom.png", url: "https://www.dexcom.com" },
  { name: "Eli Lilly and Company", logo: "/events/sponsors/eli-lilly.png", url: "https://www.lilly.com" },
  { name: "Novartis", logo: "/events/sponsors/novartis.jpg", url: "https://www.novartis.com" },
  { name: "AbbVie", logo: "/events/sponsors/abbvie.png", url: "https://www.abbvie.com" },
  { name: "Pfizer", logo: "/events/sponsors/pfizer.png", url: "https://www.pfizer.com" },
  { name: "Johnson & Johnson", logo: "/events/sponsors/johnson-and-johnson.jpg", url: "https://www.jnj.com" },
  { name: "Bayer", logo: "/events/sponsors/bayer.png", url: "https://www.bayer.com" },
  { name: "Genentech", logo: "/events/sponsors/genentech.png", url: "https://www.gene.com" },
  { name: "Alnylam Pharmaceuticals", logo: "/events/sponsors/alnylam.png", url: "https://www.alnylam.com" },
  { name: "Travere Therapeutics", logo: "/events/sponsors/travere-therapeutics.png", url: "https://www.travere.com" },
  { name: "Molina Healthcare of Illinois", logo: "/events/sponsors/molina-healthcare.jpg", url: "https://www.molinahealthcare.com" },
  { name: "Gift of Hope", logo: "/events/sponsors/gift-of-hope.png", url: "https://www.giftofhope.org" },
  { name: "Arthritis Foundation", logo: "/events/sponsors/arthritis-foundation.png", url: "https://www.arthritis.org" },
  {
    name: "UChicago Medicine Urban Health Initiative",
    logo: "/events/sponsors/urban-health-initiative.jpg",
    url: "https://www.uchicagomedicine.org/about-us/community/urban-health-initiative",
  },
  { name: "NowIncluded", logo: "/events/sponsors/nowincluded.png", url: "https://www.nowincluded.com" },
  {
    name: "Habilitative Systems, Inc.",
    logo: "/events/sponsors/habilitative-systems.jpg",
    url: "https://www.habilitative.org",
  },
  // Display-only (no obvious official site to link confidently):
  { name: "Solomon Group, LLC", logo: "/events/sponsors/solomon-group.png" },
  { name: "Neighborhood Loans", logo: "/events/sponsors/neighborhood-loans.png", url: "https://www.neighborhoodloans.com" },
  { name: "Blaqs Lounge", logo: "/events/sponsors/blaqs-lounge.png" },
  { name: "Real Men Cook", logo: "/events/sponsors/real-men-cook.png", url: "https://www.realmencook.com" },
];

export const events: Event[] = [
  {
    id: "jesse-jackson-memorial-2026",
    title: "Omega Memorial Service for Bro. Rev. Jesse L. Jackson, Sr.",
    host: "Iota Chapter, Omega Psi Phi Fraternity, Inc. — Tenth District",
    hostChapter: "Ι",
    category: "Brotherhood",
    start: "2026-03-05T18:00:00-06:00",
    dateLabel: "Thursday, March 5, 2026",
    timeLabel: "6:00 PM",
    location: "Rainbow PUSH Coalition Headquarters, Chicago, IL",
    description: [
      "Omega Memorial Service for our departed Brother, Rev. Jesse L. Jackson, Sr. Hosted by the Iota Chapter of Omega Psi Phi Fraternity, Inc. (Tenth District).",
    ],
    flyer: "/events/JesseJackson_Memorial_2026.jpg",
    flyerBack: "/events/JesseJackson_Memorial_Program_2026.jpg",
    secondaryLink: "https://youtu.be/GFLXafU1VqU",
    secondaryLinkLabel: "Watch Tribute Video",
    callout: "In Loving Memory of Bro. Rev. Jesse L. Jackson, Sr.",
    status: "past",
  },
  {
    id: "fathers-day-cookowt-2026",
    title: "3rd Annual Father's Day CookOwt & Black Men's Wellness Day",
    host: "One Omega Foundation / Chicagoland Omega Chapters",
    category: "Community · Wellness",
    start: "2026-06-20T07:00:00-05:00",
    end: "2026-06-20T21:00:00-05:00",
    dateLabel: "Saturday, June 20, 2026",
    timeLabel: "7:00 AM – 9:00 PM",
    location: "Washington Park, 5531 S King Dr, Chicago, IL 60615",
    description: [
      "Join the brothers of One Omega Foundation and Chicagoland's Omega Psi Phi chapters for the 3rd Annual Father's Day CookOwt — a full-day celebration of fatherhood, brotherhood, and Black men's wellness at Washington Park, Chicago.",
      "The day features free health screenings, wellness resources, food, and community fellowship. Early arrival is strongly encouraged — parking fills quickly and health screenings begin at opening. Don't miss your chance to participate in free screenings before the crowds arrive.",
    ],
    flyer: "/events/Fathers Day Cookowt Flyer.jpeg",
    callout:
      "🎉 Thank you to every brother, family, and partner who came out to celebrate fatherhood and Black men's wellness at Washington Park!",
    sponsors: fathersDayCookOwtSponsors,
    sponsorsLabel: "Thank you to our sponsors & partners",
    link: "https://www.eventbrite.com/e/2026-black-mens-wellness-day-chicago-tickets-1944149807409",
    nominationHref: "/events/nominate-father-of-the-year",
    nominationLabel: "Nominate Father of the Year",
    merchHref:
      "https://www.hustlersmba.com/product-page/2026-father-s-day-cookowt-t-shirt",
    merchLabel: "Shop the Official T-Shirt",
    status: "past",
  },
  {
    id: "women-of-excellence-2026",
    title: "Mother's Day Women of Excellence Gospel Brunch & Awards Ceremony",
    host: "The Uplift Foundation in association with Chi Lambda Lambda (ΧΛΛ)",
    hostChapter: "ΧΛΛ",
    category: "Community",
    start: "2026-05-09T11:00:00-05:00",
    end: "2026-05-09T15:00:00-05:00",
    recurrence: "Annual",
    dateLabel: "Saturday, May 9, 2026",
    timeLabel: "11:00 AM – 3:00 PM (doors open at 11:00 AM)",
    location:
      "Tuscany Falls Banquets & Events, 9425 W 191st St, Mokena, IL 60448",
    description: [
      "An afternoon of gospel, community, and recognition — honoring the Women of Excellence in our lives. Co-hosted by The Uplift Foundation and the Chi Lambda Lambda Chapter of Omega Psi Phi Fraternity, Inc.",
      "Tickets — Early Bird: $75 · General Admission: $85 · Tables: $750.",
    ],
    flyer: "/events/MothersDay.jpeg",
    callout:
      "🎉 Thank you to everyone who came out to honor the Women of Excellence!",
    status: "past",
  },
  {
    id: "closet-clean-out-2026",
    title: "Closet Clean-Out — Declutter and Donate",
    host: "Rho Gamma Gamma Chapter (ΡΓΓ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΡΓΓ",
    category: "Service",
    start: "2026-05-15T18:00:00-05:00",
    end: "2026-05-17T17:00:00-05:00",
    dateLabel: "May 15–17, 2026 (Fri – Sun)",
    timeLabel: "See collection windows below",
    location:
      "Rho Gamma Gamma Facility · 1462 W 115th St, Chicago, IL 60643",
    description: [
      "Support Rho Gamma Gamma's Social Action Programs with a community closet clean-out — declutter your home, donate to neighbors in need. Drop off at the chapter's facility on any of three community collection days:",
      "Friday, May 15 (6:00–9:00 PM) · Saturday, May 16 (10:00 AM–6:00 PM) · Sunday, May 17 (2:00–5:00 PM)",
      "Items needed: men's, women's, and children's clothing · coats · shoes · winter accessories · handbags · backpacks · bedding · pillows · curtains. All items must be clean and in fair condition.",
      "Please gather donations into black heavy-duty garbage bags. Chapter goal: 1,250 bags collected for the community.",
    ],
    flyer: "/events/ClosetClean-out_2026.jpeg",
    additionalCalendarDates: ["2026-05-16", "2026-05-17"],
    callout:
      "🎉 Thank you to everyone who donated and supported our Social Action Programs!",
    status: "past",
  },
  {
    id: "celebrate-womanhood-2026",
    title: "Celebrate Womanhood — Women's Brunch",
    host: "Sigma Omega Chapter (ΣΩ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΣΩ",
    category: "Community",
    start: "2026-05-16T12:00:00-05:00",
    end: "2026-05-16T16:00:00-05:00",
    dateLabel: "Saturday, May 16, 2026",
    timeLabel: "12:00 PM – 4:00 PM",
    location: "DoubleTree Hotel, 5000 W 127th St, Alsip, IL",
    description: [
      "The Men of Sigma Omega Chapter celebrate the women in our lives — Honoring Strength · Motherhood · Success. Featuring inspirational speaker Dr. Velvetta M. Young.",
      "Tickets — $60. Payment via TicketFalcon, Venmo (@SigmaOmegaOPPF), Cash App ($sigmaOmegaOPPF), or check. Donations welcome.",
    ],
    flyer: "/events/SigmaOmega_Womanhood_2026.jpg",
    callout:
      "🎉 Thank you to everyone who came out to celebrate the women in our lives!",
    status: "past",
  },
  {
    id: "coleman-love-2026",
    title: "Coleman Love",
    host: "Chi Lambda Lambda (ΧΛΛ)",
    hostChapter: "ΧΛΛ",
    category: "Social",
    start: "2026-05-24T18:00:00-05:00",
    end: "2026-05-24T23:00:00-05:00",
    recurrence: "Annual",
    dateLabel: "Sunday, May 24, 2026",
    timeLabel: "6:00 PM – 11:00 PM",
    location: "Red Star Kitchen+Bar",
    description: [
      "Coleman Love is an annual celebration honoring the anniversary of Frank Coleman and Edna Brown — a union that has inspired community, commitment, and service. What began as a personal milestone has grown into a beloved tradition of giving back, bringing together friends, family, and neighbors to mark love in its most meaningful form: action.",
      "Proceeds from Coleman Love benefit students in our local service area, funding school supplies and books for children who need them most. Every ticket purchased, every donation made, and every moment shared at this event puts pencils in hands and pages in front of young minds.",
      "Celebrate love. Invest in the future.",
    ],
    flyer: "/events/Coleman-Love_2026.jpg",
    secondaryLink: "https://colemanlovechicago.com",
    secondaryLinkLabel: "Event Website",
    callout:
      "🎉 Thank you to everyone who came out! Coleman‑Love III returns Sunday, May 30, 2027 — bigger and better. Save the date.",
    status: "past",
  },
  {
    id: "golf-outing-2026",
    title: "21st Annual Scholarship Golf Outing",
    host: "The Uplift Foundation in partnership with Chi Lambda Lambda (ΧΛΛ)",
    hostChapter: "ΧΛΛ",
    category: "Scholarship",
    start: "2026-07-09T09:00:00-05:00",
    recurrence: "Annual",
    dateLabel: "Thursday, July 9, 2026",
    timeLabel: "9:00 AM shotgun start",
    location: "Glenwoodie Golf Club, 19301 State Street, Glenwood, IL 60425",
    description: [
      "The 21st Annual Scholarship Golf Outing — a day of golf and fellowship benefiting college-bound students from Chicago's South Suburbs. Hosted by The Uplift Foundation in partnership with the Chi Lambda Lambda Chapter of Omega Psi Phi Fraternity, Inc.",
      "Registration — Single Player: $160 · Foursome: $640 · Luncheon Only: $60. Sponsorships available: Hole Sponsor $200 · Half-Way $500 · Manhood & Scholarship $1,500 · Gold $2,500 · Purple $5,000 · Corporate $10,000.",
      "Contact: Harold Pierce (Chairman) 408.706.0185 · Terence Jackson (Vice Chairman) 708.601.3704. The Uplift Foundation is a recognized 501(c)(3) — contributions are tax-deductible.",
    ],
    flyer: "/events/Golf_Outing_2026.jpeg",
    link: "https://chilambdalambda.wildapricot.org/event-6547840",
    status: "upcoming",
  },
  {
    id: "food-pantry-2026",
    title: "Food Pantry — Free Grocery Giveaway",
    host: "Chi Lambda Lambda (ΧΛΛ), Omega Psi Phi Fraternity, Inc. & the Village of Hazel Crest",
    hostChapter: "ΧΛΛ",
    category: "Service",
    start: "2026-06-02T11:00:00-05:00",
    end: "2026-06-02T15:00:00-05:00",
    dateLabel: "Tuesday, June 2, 2026",
    timeLabel: "11:00 AM – 3:00 PM",
    location:
      "Hazel Crest Municipal Center, 3601 W. 183rd St, Hazel Crest, IL",
    description: [
      "A free grocery giveaway open to the community — hosted by the Chi Lambda Lambda Chapter of Omega Psi Phi Fraternity, Inc. and the Village of Hazel Crest, in coordination with the Rho Gamma Gamma Chapter.",
    ],
    flyer: "/events/FoodPantry_2026.png",
    callout:
      "🎉 Thank you to everyone who came out — together we showed up for our neighbors.",
    status: "past",
  },
  {
    id: "bowties-and-stilettos-2026",
    title: "Urban Excellence: Bowties and Stilettos",
    host: "Nu Pi Chapter (ΝΠ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΝΠ",
    category: "Social",
    start: "2026-06-06T15:00:00-05:00",
    end: "2026-06-06T21:00:00-05:00",
    dateLabel: "Saturday, June 6, 2026",
    timeLabel: "3:00 PM – 9:00 PM",
    location:
      "Cinecity Studios, 1414 S. Western Ave, Chicago, IL 60608",
    description: [
      "An upscale evening of urban excellence — a curated VIP experience featuring premium food truck options at Cinecity Studios' indoor/outdoor venue.",
      "Hosted by the Nu Pi Chapter of Omega Psi Phi Fraternity, Inc.",
    ],
    flyer: "/events/BowtiesStilettos_2026.jpg",
    callout:
      "🎉 Thank you to everyone who came out for an evening of urban excellence!",
    status: "past",
  },
  {
    id: "mens-health-day-2026",
    title: "Omega Path — Men's Health Day Initiative",
    host: "Omicron Mu Mu Chapter (ΟΜΜ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΟΜΜ",
    category: "Wellness",
    start: "2026-06-06T10:00:00-05:00",
    end: "2026-06-06T13:30:00-05:00",
    dateLabel: "Saturday, June 6, 2026",
    timeLabel: "10:00 AM – 1:30 PM",
    location:
      "Blue Door Neighborhood Center, 11840 S Marshfield Ave, Chicago, IL 60643",
    description: [
      "Omega Path — the Men's Health Day Initiative of the Omicron Mu Mu Chapter of Omega Psi Phi Fraternity, Inc. — empowering men through health awareness, education, and prevention.",
      "The day brought together health professionals, expert speakers, a mental health specialist, wellness resources, and preventative care guidance: building stronger men, healthier communities, and brighter futures.",
    ],
    flyer: "/events/MensHealthDay_2026.png",
    callout:
      "🎉 Thank you to everyone who came out for Omega Path — Men's Health Day!",
    status: "past",
  },
  {
    id: "lake-jam-2026",
    title: "Lake Jam '26",
    host: "Mu Xi Chapter (ΜΞ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΜΞ",
    category: "Social",
    start: "2026-06-13T18:00:00-05:00",
    end: "2026-06-14T00:00:00-05:00",
    dateLabel: "Saturday, June 13, 2026",
    timeLabel: "6:00 PM – Midnight",
    location:
      "13926 S. Croissant Dr., Burnham, IL 60633 (139th & Torrence)",
    description: [
      "Lake Jam '26 — an evening of music, refreshments, and brotherhood presented by the Mu Xi Ques at 139th & Torrence in Burnham, IL.",
      "Music by DJ Rated AG. Refreshments provided · cash bar available. Parking at 14001 S. Croissant Dr.",
      "Vendor opportunities: 312.531.1171 · Follow @muxibruhz1911",
    ],
    flyer: "/events/LakeJam_2026.jpeg",
    link: "https://www.ticketfalcon.com/e/muxi-chapter-lake-jam/",
    status: "upcoming",
  },
  {
    id: "social-action-hour-2026",
    title: "The Social Action Hour",
    host: "Sigma Omega Chapter (ΣΩ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΣΩ",
    category: "Wellness",
    start: "2026-06-18T19:00:00-05:00",
    end: "2026-06-18T20:00:00-05:00",
    dateLabel: "Thursday, June 18, 2026",
    timeLabel: "7:00 PM – 8:00 PM CT",
    location: "Virtual · Live on Zoom",
    description: [
      "The Sigma Omega Chapter of Omega Psi Phi Fraternity, Inc. presents The Social Action Hour — turning virtual conversations into global impact. This session: “Being Proactive About Your Healthcare in a Complex Medical System.”",
      "Featuring board-certified physician Dr. Michael Carter, MD — an anesthesiologist who built a 16-year career in anesthesia and cosmetic surgery before shifting his focus due to personal health challenges. Today he specializes in functional and anti-aging medicine, dedicated to uncovering and treating the root causes of illness.",
      "Open to the public and held live on Zoom. RSVP at TheSocialActionHour.com to join the conversation.",
    ],
    flyer: "/events/SocialActionHour_2026.jpeg",
    secondaryLink: "https://thesocialactionhour.com",
    secondaryLinkLabel: "RSVP",
    status: "upcoming",
  },
  {
    id: "give-hope-2026",
    title: "Give Hope — Blood Drive",
    host: "Chi Lambda Lambda Chapter (ΧΛΛ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΧΛΛ",
    category: "Service",
    start: "2026-06-27T10:00:00-05:00",
    end: "2026-06-27T14:30:00-05:00",
    dateLabel: "Saturday, June 27, 2026",
    timeLabel: "10:00 AM – 2:30 PM",
    location:
      "HF Racquet & Fitness, 2920 183rd Street, Homewood, IL 60430",
    description: [
      "Donate blood and help save lives. The Chi Lambda Lambda Chapter of Omega Psi Phi Fraternity, Inc., in partnership with Versiti Blood Center of Illinois, is hosting a community blood drive supporting patients across Chicago-area and Northwest Indiana hospitals.",
      "32 donors needed — appointments preferred. Call 1-800-786-4483 or register online. Donate and receive a Smokey Bear shirt — because only you can prevent a blood shortage.",
    ],
    flyer: "/events/GiveHope_2026.png",
    link: "https://tinyurl.com/2zskubsb",
    status: "upcoming",
  },
  {
    id: "qountry-qlub-2026",
    title: "The Qountry Qlub",
    host: "Rho Gamma Gamma Chapter (ΡΓΓ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΡΓΓ",
    category: "Social",
    start: "2026-06-28T15:00:00-05:00",
    end: "2026-06-28T21:00:00-05:00",
    dateLabel: "Sunday, June 28, 2026",
    timeLabel: "3:00 PM – 9:00 PM",
    location: "Renaissance Bronzeville, 4641 S. King Dr., Chicago, IL",
    description: [
      "Join the Men of the Rho Gamma Gamma Chapter of Omega Psi Phi Fraternity, Inc. for The Qountry Qlub — an afternoon social at the Renaissance in Bronzeville.",
      "Attire: Polo Shirts / Tennis Skirts. Cigars welcome on the patio.",
    ],
    flyer: "/events/QountryQlub_2026.png",
    link: "https://QountryQlub.eventbrite.com",
    status: "upcoming",
  },
  {
    id: "council-basilei-q3-2026",
    title: "Council of Basilei Quarterly Convening",
    host: "One Omega Foundation",
    category: "Foundation",
    start: "2026-07-18T10:00:00-05:00",
    recurrence: "Quarterly",
    dateLabel: "Quarterly · TBA (placeholder date)",
    location: "Chicago, IL",
    description: [
      "Joint session of all thirteen chapter leaders, hosted rotating across Chicagoland.",
    ],
    status: "upcoming",
  },
  {
    id: "two-man-scramble-2026",
    title: "2 Man Scramble at Stony Creek Golf Course",
    host: "JCCL Community Development Corporation in partnership with the Nu Pi Chapter (ΝΠ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΝΠ",
    category: "Scholarship",
    start: "2026-08-07T12:00:00-05:00",
    end: "2026-08-07T18:00:00-05:00",
    recurrence: "Annual",
    dateLabel: "Friday, August 7, 2026",
    timeLabel: "12:00 PM (Noon) – 6:00 PM",
    location: "Stony Creek Golf Course, 5850 W. 103rd St, Oak Lawn, IL 60453",
    description: [
      "Join JCCL Community Development Corporation and the Nu Pi Chapter of Omega Psi Phi Fraternity, Inc. for a day of friendly competition, community, and purpose at the annual 2 Man Scramble. Proceeds go toward the Scholarship Fund — supporting the next generation through education.",
      "Cost: $150 per golfer. On-course contests & prizes: eight $50 Closest to the Pin contests · $500 Skins Pot · $100 Eagle Pot. Awards Dinner Only package available for $40 per person.",
      "Friendship is essential to the soul. For more info visit JCCL.org.",
    ],
    flyer: "/events/2ManScramble_2026.jpeg",
    link: "https://www.zeffy.com/en-US/ticketing/2026-kennedy-eskridge-2-man-scramble-golf-outing-2",
    status: "upcoming",
  },
  {
    id: "groove-qruise-2026",
    title: "Groove Qruise",
    host: "Nu Pi Chapter (ΝΠ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΝΠ",
    category: "Social",
    start: "2026-08-09T12:45:00-05:00",
    end: "2026-08-09T17:00:00-05:00",
    recurrence: "Annual",
    dateLabel: "Sunday, August 9, 2026",
    timeLabel: "Boarding 12:45 PM · Sail 1:30 – 5:00 PM",
    location: "DuSable Harbor, 111 N Lake Shore Drive, Chicago, IL (aboard the Anita Dee II Yacht)",
    description: [
      "Get on board for the Groove Qruise — a day on the water aboard the Anita Dee II Yacht with fellowship and great music, hosted by the Nu Pi Chapter of Omega Psi Phi Fraternity, Inc. Good music. Good people. Great vibes on the water!",
      "Boarding begins at 12:45 PM; the yacht sails 1:30 – 5:00 PM from DuSable Harbor. Proceeds support the chapter's community service events.",
      "Contact: 773-732-8292.",
    ],
    flyer: "/events/GrooveQruise_2026.jpeg",
    link: "https://GrooveQruise2026.eventbrite.com",
    status: "upcoming",
  },
  {
    id: "bowling-with-the-bruhz-2026",
    title: "Bowling with the Bruhz — Strike for a Cause",
    host: "Omicron Mu Mu Chapter (ΟΜΜ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΟΜΜ",
    category: "Scholarship",
    start: "2026-08-15T15:00:00-05:00",
    end: "2026-08-15T18:00:00-05:00",
    dateLabel: "Saturday, August 15, 2026",
    timeLabel: "3:00 PM – 6:00 PM",
    location: "Lynwood Bowl, 2581 Glenwood Lansing Road, Lynwood, IL 60411",
    description: [
      "Bowl. Connect. Give Back. The Omicron Mu Mu Chapter of Omega Psi Phi Fraternity, Inc. invites the community to Bowling with the Bruhz — an afternoon of bowling and fellowship supporting the scholarships the chapter awards to youth throughout the year.",
      "Reserve your lane — Full Lane (6 bowlers): $210 · 2–5 Bowlers: $40 each · Individual: $40 · Kick It With The Bruhz (no bowling): $20. Includes two hours of bowling with shoes; food and spirits available for purchase at the alley.",
      "Split the Pot raffle at the event — win big and support the community.",
    ],
    flyer: "/events/BowlingWithTheBruhz_2026.jpg",
    link: "https://www.zeffy.com/en-US/ticketing/omicron-mu-mu-chapter-fundraiser",
    status: "upcoming",
  },
  {
    id: "chapter-cookowt-2026",
    title: "Chi Lambda Lambda Chapter CookOwt",
    host: "Chi Lambda Lambda Chapter (ΧΛΛ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΧΛΛ",
    category: "Social",
    start: "2026-08-22T11:00:00-05:00",
    end: "2026-08-22T20:00:00-05:00",
    recurrence: "Annual",
    dateLabel: "Saturday, August 22, 2026",
    timeLabel: "11:00 AM – 8:00 PM",
    location:
      "Midlothian Meadows Forest Preserve — Shelter/Grove #2, Crawford Ave north of W 159th St, Cook County, IL 60428",
    description: [
      "The Brothers of the Chi Lambda Lambda Chapter of Omega Psi Phi Fraternity, Inc. invite you to our annual Chapter CookOwt — a day of fellowship, food, and community in the true Omega spirit. Good food. Good brotherhood. Great time.",
      "Rooted in our motto that \"friendship is essential to the soul,\" the CookOwt brings together Brothers, family, friends, and neighbors for an afternoon of great food, music, games, and good company. Whether you're a longtime member of the Omega family or joining us for the first time, you'll find a warm welcome, a full plate, and the brotherhood that defines Chi Lambda Lambda.",
      "Come out, bring the family, and enjoy the fellowship. Manhood, Scholarship, Perseverance, and Uplift — on and off the grill.",
    ],
    flyer: "/events/ChapterCookOwt_2026.jpg",
    link: "https://chilambdalambda.com/events/chapter-cookowt",
    status: "upcoming",
  },
  {
    id: "omegas-on-the-lake-2026",
    title: "Omegas On The Lake",
    host: "Alpha Chi Chapter (AX), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "AX",
    category: "Scholarship",
    start: "2026-08-22T18:00:00-05:00",
    end: "2026-08-22T23:00:00-05:00",
    recurrence: "Annual",
    dateLabel: "Saturday, August 22, 2026",
    timeLabel: "6:00 PM – 11:00 PM",
    location: "East Chicago Marina, 3301 Aldis St., East Chicago, IN 46312",
    description: [
      "Come hang out with the Bruhz of the Alpha Chi Chapter of Omega Psi Phi Fraternity, Inc. for food, fun, and entertainment at their annual signature scholarship fundraising event, held lakeside at the East Chicago Marina.",
      "Food provided by Chef Tim Bellamy · Sounds by DJ Dark Nite Entertainment · Live music by the Steve Manns Band. Vendors on site and a 50/50 raffle at the event.",
      "Tickets — $75 in advance · $85 at the door. Contact Bro. Greg Fleming (219) 614-8139 or Bro. Kerry Shotwell (219) 779-2834.",
    ],
    flyer: "/events/OmegasOnTheLake_2026.png",
    link: "https://www.zeffy.com/en-US/ticketing/omegas-on-the-lake",
    status: "upcoming",
  },
  {
    id: "omm-weekend-kickoff-fish-fry-2026",
    title: "OMM Weekend Kickoff — After Work Fish Fry Social",
    host: "Omicron Mu Mu Chapter (ΟΜΜ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΟΜΜ",
    category: "Social",
    start: "2026-09-04T17:00:00-05:00",
    end: "2026-09-04T22:00:00-05:00",
    dateLabel: "Friday, September 4, 2026",
    timeLabel: "5:00 PM – 10:00 PM",
    location: "BlaQ's Lounge, 7628 S. Cottage Grove Ave., Chicago, IL 60619",
    description: [
      "Come OWT and kick it with the Bruhz as the Omicron Mu Mu Chapter of Omega Psi Phi Fraternity, Inc. starts the festivities celebrating 15 years of Brotherhood and Service — the OMM Weekend Kickoff at BlaQ's Lounge.",
      "Free entry. Fish & fries plates are only $5 and help fund chapter initiatives, with drink specials available all evening. Food by Chef Bro. Richard Cornell.",
      "Huge outdoor patio, good vibes, great atmosphere — cigars welcome.",
    ],
    flyer: "/events/AfterWorkFishFry_2026.png",
    callout: "🎣 Free entry — $5 fish & fries plates support chapter initiatives.",
    status: "upcoming",
  },
  {
    id: "rggques-annual-cookowt-2026",
    title: "RGGQUES Annual CookOWT",
    host: "Rho Gamma Gamma Chapter (ΡΓΓ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΡΓΓ",
    category: "Social",
    start: "2026-09-05T12:00:00-05:00",
    end: "2026-09-05T18:00:00-05:00",
    recurrence: "Annual",
    dateLabel: "Saturday, September 5, 2026",
    timeLabel: "12:00 PM – 6:00 PM (9:00 AM yoga & fitness class)",
    location: "Hayes Park, 2936 W. 85th St., Chicago, IL",
    description: [
      "The Men of the Rho Gamma Gamma Chapter of Omega Psi Phi Fraternity, Inc. invite you to the ΡΓΓ Annual CookOWT at Hayes Park — a day of family, fun, food, and fellowship in the heart of the community.",
      "The day opens with a 9:00 AM yoga and fitness class, with the CookOWT running 12:00 PM – 6:00 PM. Sounds by DJ Extacee.",
    ],
    flyer: "/events/RGGQUESCookOWT_2026.jpeg",
    secondaryLink: "https://rhogammagamma.org",
    secondaryLinkLabel: "Chapter Website",
    callout: "🧘🏾 Start the day with the 9:00 AM yoga & fitness class.",
    status: "upcoming",
  },
  {
    id: "omm-charter-day-2026",
    title: "15th Charter Day Celebration",
    host: "Omicron Mu Mu Chapter (ΟΜΜ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΟΜΜ",
    category: "Social",
    start: "2026-09-05T13:00:00-05:00",
    end: "2026-09-05T17:00:00-05:00",
    dateLabel: "Saturday, September 5, 2026",
    timeLabel: "1:00 PM – 5:00 PM (doors open at 12:30 PM)",
    location: "The Atrium, 4151 183rd St., Country Club Hills, IL 60478",
    description: [
      "Come celebrate 15 years of Brotherhood and Service with the Omicron Mu Mu Chapter of Omega Psi Phi Fraternity, Inc. — an afternoon of celebration, fellowship, and legacy honoring 15 years of Brotherhood, Scholarship, Perseverance, Uplift, and Service.",
      "Your ticket includes a catered lunch and one complimentary drink ticket. Tickets are $60. Attire is semi-formal; doors open at 12:30 PM.",
      "Honoring our past · Celebrating our present · Committing to our future.",
    ],
    flyer: "/events/CharterCelebration_2026.jpeg",
    link: "https://www.zeffy.com/en-US/ticketing/omicron-mu-mu-15-year-charter-day-celebration",
    status: "upcoming",
  },
  {
    id: "hooks-and-heels-2026",
    title: "Hooks & Heels — Scholarship Boat Ride (House Edition)",
    host: "Rho Gamma Gamma Chapter (ΡΓΓ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΡΓΓ",
    category: "Social",
    start: "2026-09-06T16:00:00-05:00",
    end: "2026-09-06T18:00:00-05:00",
    dateLabel: "Sunday, September 6, 2026",
    timeLabel: "4:00 PM – 6:00 PM (boarding at 3:00 PM)",
    location:
      "Navy Pier, 600 E. Grand Ave, Chicago, IL 60611 (aboard the Spirit of Chicago)",
    description: [
      "Set sail with the Men of the Rho Gamma Gamma Chapter of Omega Psi Phi Fraternity, Inc. for Hooks & Heels — the Scholarship Boat Ride, House Edition, aboard the Spirit of Chicago. Boarding begins at 3:00 PM at Navy Pier; the boat sails 4:00 – 6:00 PM.",
      "Early Bird Ticket: $85 · VIP Tables available (table of eight — board first, cake at the table, dine first, and a secured table for the After Party) · Park & Ride to Navy Pier available ($30 roundtrip).",
      "Attire: Summer Chic — no athletic apparel. Must be 21 or older with a valid state-issued ID.",
      "A portion of the proceeds benefits scholarship programs through the Rho Gamma Gamma Chapter.",
    ],
    flyer: "/events/HooksAndHeels_2026.jpeg",
    link: "https://tinyurl.com/rggboatride2026",
    status: "upcoming",
  },
  {
    id: "youth-voter-registration-day-2026",
    title:
      "Rev. Jesse L. Jackson, Sr. Youth Voter Registration & Empowerment Day",
    host: "Rainbow PUSH Coalition & the Jesse L. Jackson Youth Voter Empowerment Bill Coalition — supported by One Omega Foundation and the Chicagoland Omega chapters",
    category: "Community",
    start: "2026-09-10T08:30:00-05:00",
    end: "2026-09-10T14:00:00-05:00",
    dateLabel: "Thursday, September 10, 2026",
    timeLabel:
      "Program 10:00 AM – 1:00 PM · Volunteers 8:30 AM – 2:00 PM (set-up through breakdown)",
    location:
      "Rainbow PUSH Coalition Headquarters, 930 E. 50th Street, Chicago, IL 60615",
    description: [
      "Chicagoland Men of Omega: let's show up and serve. Commissioner Tara Stamps has called on the Men of Omega Psi Phi Fraternity, Inc., Chicagoland Chapters, to show up in full force for a day of service, civic engagement, and youth empowerment as part of National Teen Voter Registration Day.",
      "More than 700 young people will gather at Rainbow PUSH for the Rev. Jesse L. Jackson, Sr. Youth Voter Registration & Empowerment Day. The program runs 10:00 AM – 1:00 PM; volunteers are asked to serve the full 8:30 AM – 2:00 PM window.",
      "Volunteers are needed for student check-in, registration support, wayfinding and guest assistance, event set-up and breakdown, and general support. Omega Psi Phi Fraternity, Inc. is also asked to host a community resource table highlighting the Fraternity's social impact, community initiatives, and upcoming events throughout the Chicagoland area.",
      "Who should attend: high school juniors and seniors, private-school students, GED students, homeschooled students, young people not currently enrolled in school, and families, educators, schools, and community organizations. You may register to vote if you are a U.S. citizen and will be 18 on or before November 3, 2026.",
      "Come ready to register: bring an Illinois ID or driver's license, proof of your current address, the last four digits of your Social Security number, and a cell phone or Chromebook. Sponsored school buses are available through Chicago Votes on a first-come, first-served basis.",
      "For information: Tara4Commissioner24@gmail.com. Brothers may also contact Jamair Atkins, Chief of Staff, at 708-539-1635 for additional details. HB 4339 — it's the law!",
    ],
    flyer: "/events/YouthVoterDay_2026.jpg",
    flyerBack: "/events/YouthVoterDay_Volunteers_2026.jpg",
    secondaryLink: "https://www.facebook.com/share/p/19dWFbFc46/",
    secondaryLinkLabel: "Volunteer Sign-Up (Facebook)",
    callout:
      "Volunteers needed — comment \"VOLUNTEER\" on the Facebook post to sign up.",
    status: "upcoming",
  },
  {
    id: "your-voice-your-vote-your-health-2026",
    title: "Your Voice. Your Vote. Your Health.",
    host: "NAACP Chicago Far-South Suburban Branch, in association with Chi Lambda Lambda (ΧΛΛ)",
    hostChapter: "ΧΛΛ",
    category: "Community",
    start: "2026-09-12T12:00:00-05:00",
    end: "2026-09-12T14:00:00-05:00",
    dateLabel: "Saturday, September 12, 2026",
    timeLabel: "12:00 PM – 2:00 PM",
    location:
      "St. John's Lutheran School, 4231 W. 183rd Street, Country Club Hills, IL 60478",
    description: [
      "The NAACP Chicago Far-South Suburban Branch invites you, your family, and friends to join us for \"Your Voice. Your Vote. Your Health.\" — a community event that empowers residents through voter engagement, health awareness, and access to resources.",
      "Come out to get informed, get involved, and make your voice heard. Jewel-Osco Pharmacy will also be on-site, offering flu and other vaccines — scan the QR code on the flyer to register with Jewel-Osco Pharmacy to receive vaccines on-site.",
      "This is an opportunity to connect with your community, prioritize your health, and remember the power of your vote. Register. Vote. Make a Difference. Your voice matters. Your vote counts. Your health depends on it.",
      "Please share this invitation with your family, friends, neighbors, and community networks. Our Community. Our Power. Our Future.",
    ],
    flyer: "/events/HealthFair_NAACP_2026.jpg",
    callout: "Be informed. Be involved. Be heard.",
    status: "upcoming",
  },
  {
    id: "corks-and-ques-2026",
    title: "Corks & Ques — Wine & Spirit Tasting",
    host: "Nu Pi Chapter (ΝΠ), Omega Psi Phi Fraternity, Inc. & JCCL Community Development Corporation",
    hostChapter: "ΝΠ",
    category: "Social",
    start: "2026-10-03T13:00:00-05:00",
    end: "2026-10-03T17:00:00-05:00",
    recurrence: "Annual",
    dateLabel: "Saturday, October 3, 2026",
    timeLabel: "1:00 PM – 5:00 PM",
    location: "Zhou B Art Center, 1029 W. 35th St., Chicago, IL",
    description: [
      "An afternoon of wine and spirit tasting with great music, art, and a grown and sexy atmosphere. Presented by the Nu Pi Chapter of Omega Psi Phi Fraternity, Inc. and JCCL Community Development Corporation.",
      "Theme: Grown & Sexy. This event supports the chapter's mandated programs.",
    ],
    flyer: "/events/CorksAndQues_2026.jpeg",
    link: "https://corksandques2026.eventbrite.com",
    status: "past",
  },
  {
    id: "cook-county-youth-healthcare-career-expo-2026",
    title: "Cook County Youth Healthcare Career Expo 2026",
    host: "One Omega Foundation / Tenth District Omega STEM Committee",
    category: "Community",
    start: "2026-10-28T09:30:00-05:00",
    end: "2026-10-28T13:30:00-05:00",
    dateLabel: "Wednesday, October 28, 2026",
    timeLabel: "Session 1: 9:30–11:30 AM · Session 2: 11:30 AM–1:30 PM",
    location:
      "McCormick Place, 2301 S. Martin Luther King Dr., Chicago, IL 60616",
    description: [
      "A free community event exposing middle and high school students to healthcare careers through interactive workshops, simulations, and conversations with hospital, clinic, university, and healthcare leaders. 1,000+ students · 25+ healthcare career paths.",
      "Featured speaker: Cook County Clerk Monica Gordon.",
      "Open to students in grades 6–9. Schools, students, healthcare professionals, and exhibitors are invited to participate. Register at victory4kidz.net · (219) 806-5383 · info@victory4kidz.net.",
    ],
    flyer: "/events/CookCountyYouthHealthcareExpo_2026.png",
    link: "https://www.victory4kidz.net/cook-county-youth-health-carecareer-expo",
    callout: "Free community event — register today!",
    status: "upcoming",
  },
  {
    id: "homecoming-alumni-mixer-2026",
    title: "Homecoming Alumni Mixer",
    host: "The 9501 Alumni Group Inc.",
    category: "Social",
    start: "2026-10-29T19:30:00-05:00",
    end: "2026-10-29T23:00:00-05:00",
    dateLabel: "Thursday, October 29, 2026",
    timeLabel: "7:30 PM – 11:00 PM",
    location: "Park Manor 7evnty 5ive, 600 E. 75th St., Chicago, IL 60619",
    description: [
      "Alumni, come out and celebrate as Chicago State University hosts its first football homecoming! The 9501 Alumni Group Inc. (est. 2024) hosts a Homecoming Alumni Mixer at Park Manor 7evnty 5ive.",
      "Alumni. Connections. Good vibes. CSU pride. Expect drinks, music, and a room full of fellow Cougars.",
    ],
    flyer: "/events/HomecomingAlumniMixer_2026.jpg",
    status: "upcoming",
  },
  {
    id: "csu-homecoming-weekend-2026",
    title: "Chicago State University Homecoming Weekend — Tailgate & Football Game",
    host: "Epsilon Eta Chapter (ΕΗ), Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΕΗ",
    category: "Social",
    start: "2026-10-30T10:00:00-05:00",
    // Ends 2:00 AM Sunday Nov 1 — after the CDT→CST fall-back, so -06:00.
    end: "2026-11-01T02:00:00-06:00",
    additionalCalendarDates: ["2026-10-31"],
    dateLabel: "October 30–31, 2026 (Fri – Sat)",
    timeLabel: "Tailgate 10:00 AM – 2:00 AM each day · Game time 2:00 PM",
    location:
      "Chicago State University, Parking Lot 15, Chicago, IL · Game at SeatGeek Stadium",
    description: [
      "Chicago State University Homecoming 2026 is here — calling all alumni! Come support the university's inaugural football season at the first-ever CSU Homecoming Football Game & Tailgate. Rep your class!",
      "The Homecoming Tailgate takes place on campus in Chicago State University Parking Lot 15 — Friday, October 30 and Saturday, October 31, 10:00 AM – 2:00 AM. Food will be provided for all.",
      "Followed by the Homecoming Football Game at SeatGeek Stadium — game time 2:00 PM. Use the link for tickets to the game.",
    ],
    flyer: "/events/CSUHomecomingWeekend_2026.jpeg",
    link: "https://www.gocsucougars.com/sports/2026/2/24/tickets.aspx",
    status: "upcoming",
  },
  {
    id: "corks-and-ques-2026",
    title: "Corks & Ques — Wine & Spirit Tasting",
    host: "Nu Pi Chapter (ΝΠ), Omega Psi Phi Fraternity, Inc. & JCCL Community Development Corporation",
    hostChapter: "ΝΠ",
    category: "Social",
    start: "2026-10-03T13:00:00-05:00",
    end: "2026-10-03T17:00:00-05:00",
    recurrence: "Annual",
    dateLabel: "Saturday, October 3, 2026",
    timeLabel: "1:00 PM – 5:00 PM",
    location: "Zhou B Art Center, 1029 W. 35th St., Chicago, IL",
    description: [
      "The Nu Pi Chapter of Omega Psi Phi Fraternity, Inc. and JCCL Community Development Corporation present Corks & Ques — an afternoon of wine and spirit tasting with great music, art, and a grown and sexy atmosphere at the Zhou B Art Center.",
      "Theme: Grown & Sexy. This event supports the chapter's mandated programs.",
    ],
    flyer: "/events/CorksAndQues_2026.jpeg",
    link: "https://corksandques2026.eventbrite.com",
    status: "past",
  },
  {
    id: "cook-county-youth-healthcare-career-expo-2026",
    title: "Cook County Youth Healthcare Career Expo 2026",
    host: "Victory 4 Kidz — submitted by the Tenth District Omega STEM Committee",
    category: "Community",
    start: "2026-10-28T09:30:00-05:00",
    end: "2026-10-28T13:30:00-05:00",
    dateLabel: "Wednesday, October 28, 2026",
    timeLabel: "Session 1: 9:30 – 11:30 AM · Session 2: 11:30 AM – 1:30 PM",
    location:
      "McCormick Place, 2301 S. Martin Luther King Dr., Chicago, IL 60616",
    description: [
      "A FREE community event: the Cook County Youth Healthcare Career Expo 2026, featuring Cook County Clerk Monica Gordon as featured speaker.",
      "1,000+ students · 25+ healthcare career paths. Students in grades 6–9 will explore healthcare careers through interactive sessions and simulations, and meet hospitals, clinics, universities, and healthcare leaders.",
      "Calling schools, students, healthcare professionals, and exhibitors — healthcare professionals and exhibitors are invited to participate. For information: www.victory4kidz.net · (219) 806-5383 · info@victory4kidz.net.",
    ],
    flyer: "/events/CookCountyYouthHealthcareExpo_2026.png",
    link: "https://www.victory4kidz.net/cook-county-youth-health-carecareer-expo",
    callout: "Free community event — register today!",
    status: "upcoming",
  },
  {
    id: "jokes-for-hope-2026",
    title: "Jokes for Hope Comedy Show",
    host: "Chi Lambda Lambda Chapter (ΧΛΛ), Omega Psi Phi Fraternity, Inc. & the Chicago Metropolitan Alumnae Chapter of Delta Sigma Theta Sorority, Inc.",
    hostChapter: "ΧΛΛ",
    category: "Social",
    start: "2026-11-12T18:30:00-06:00",
    end: "2026-11-12T23:00:00-06:00",
    recurrence: "Annual",
    dateLabel: "Thursday, November 12, 2026",
    timeLabel: "Doors 6:30 PM · Show 7:30 PM",
    location:
      "Harold Washington Cultural Center, 4701 S. King Dr., Chicago, IL 60653",
    description: [
      "Chicago, the laughs are back — and they're for a good cause. The Chi Lambda Lambda Chapter of Omega Psi Phi Fraternity, Inc. and the Chicago Metropolitan Alumnae Chapter of Delta Sigma Theta Sorority, Inc. present Jokes for Hope 2026 at the Harold Washington Cultural Center.",
      "The lineup: Damon Williams (headliner) · Just Nesh (feature) · Alton \"Boogie\" Williams (opener) · hosted by Howie Bell.",
      "Last year's show put more than $2,000 in winter coats on Chicago kids and sent a gift to the March of Dimes. This year we're going bigger — net proceeds are shared equally to support both chapters' year-round community service.",
      "General Admission: $75. Tickets arrive by email with a QR code for each guest — just show your phone at the door. Grab your crew; seats go fast.",
    ],
    flyer: "/events/JokesForHope_2026.png",
    link: "https://www.jokesforhope.com/tickets",
    status: "upcoming",
  },
  {
    id: "rock-the-bellz-2026",
    title: "Rock the Bellz: A Pretty Holiday Affair",
    host: "Omicron Mu Mu Chapter (ΟΜΜ), Omega Psi Phi Fraternity, Inc. & The Essence of Ivy & Pearls Foundation",
    hostChapter: "ΟΜΜ",
    category: "Social",
    start: "2026-12-05T18:00:00-06:00",
    end: "2026-12-05T22:00:00-06:00",
    recurrence: "Annual",
    dateLabel: "Saturday, December 5, 2026",
    timeLabel: "6:00 PM – 10:00 PM",
    location: "ROW 24, 2244 S. Michigan Ave., Chicago, IL 60616",
    description: [
      "Celebrate the season with the Omicron Mu Mu Chapter of Omega Psi Phi Fraternity, Inc. and The Essence of Ivy & Pearls Foundation at our Annual 2026 Holiday Party — Rock the Bellz: A Pretty Holiday Affair.",
      "Your presence supports deserving students, children, women, and seniors through educational resources, health initiatives, and community programs throughout the Chicagoland area. These initiatives build confidence, develop leadership skills, and create opportunities for REAL impact!",
      "We look forward to sharing an evening of connection, purpose, and a great time!",
      "Tickets are $50 per person — advance ticket sales only. Table options and VIP specials are available.",
    ],
    flyer: "/events/RockTheBellz_2026.jpeg",
    link: "https://www.zeffy.com/en-US/ticketing/2026-holiday-party-7",
    status: "past",
  },
  {
    id: "talent-hunt-2027",
    title: "Talent Hunt Citywide Showcase",
    host: "Chicagoland Omega Chapters",
    category: "Scholarship",
    start: "2027-04-24T14:00:00-05:00",
    dateLabel: "Spring 2027 (planned)",
    location: "Chicago, IL",
    description: [
      "Coordinated citywide Talent Hunt program drawing high school finalists from across Chicagoland chapters.",
    ],
    status: "upcoming",
  },
  {
    id: "pg-affair-nye-2025",
    title: "The P&G Affair — A New Year's Eve Experience",
    host: "Lambda Tau Omega Chapter, Alpha Kappa Alpha Sorority, Inc. & Chi Lambda Lambda Chapter, Omega Psi Phi Fraternity, Inc.",
    hostChapter: "ΧΛΛ",
    category: "Social",
    start: "2025-12-31T20:00:00-06:00",
    end: "2026-01-01T02:00:00-06:00",
    dateLabel: "Wednesday, December 31, 2025",
    timeLabel: "8:00 PM – 2:00 AM",
    location:
      "Marriott Marquis Chicago, 2121 S Prairie Ave, Chicago, IL 60616",
    description: [
      "An unforgettable New Year's Eve, co-hosted by the Lambda Tau Omega Chapter of Alpha Kappa Alpha Sorority, Inc. and the Chi Lambda Lambda Chapter of Omega Psi Phi Fraternity, Inc., at the Marriott Marquis Chicago.",
      "Live entertainment from Windy Indie® · Sounds by DJ PHOKISS · Guest appearance by DJ Craig Elliott.",
    ],
    flyer: "/events/PGAffair_NYE.jpg",
    callout:
      "🎉 Thank you to everyone who came out and rang in 2026 with us!",
    secondaryLink: "https://pgaffair.com",
    status: "past",
  },
  {
    id: "foundation-inaugural",
    title: "Foundation Inaugural Reception",
    host: "One Omega Foundation",
    category: "Foundation",
    start: "2025-11-15T18:00:00-06:00",
    dateLabel: "November 2025",
    location: "Chicago, IL",
    description: [
      "Inaugural gathering announcing One Omega Foundation, Inc. as the coordinating entity for thirteen chapters.",
    ],
    status: "past",
  },
];

export function getFeaturedEvent(): Event | undefined {
  return events.find(
    (e) => e.featured && e.status === "upcoming" && !isEventPast(e)
  );
}

export function getNonFeaturedEventsByStatus(status: EventStatus): Event[] {
  return events.filter((e) => e.status === status && !e.featured);
}

/** Sort by start date ascending. */
export function sortByStart(list: Event[]): Event[] {
  return [...list].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()
  );
}

/**
 * Group events by their YYYY-MM-DD start date for fast calendar lookup.
 * Honors the optional `additionalCalendarDates` field so a single event
 * entry can appear on multiple calendar cells (e.g. a multi-day drive).
 */
export function groupByDay(list: Event[]): Map<string, Event[]> {
  const out = new Map<string, Event[]>();
  for (const e of list) {
    const keys = [
      isoDateKey(new Date(e.start)),
      ...(e.additionalCalendarDates ?? []),
    ];
    for (const key of keys) {
      const arr = out.get(key) ?? [];
      arr.push(e);
      out.set(key, arr);
    }
  }
  return out;
}

/**
 * Returns true if the event is finished as of `now`. Uses the event's `end`
 * when present; otherwise falls back to `start + 24h` so a single-date event
 * (no end specified) remains visible throughout its start day.
 *
 * Events explicitly flagged with status: "past" always return true regardless
 * of dates — lets us manually retire an event early.
 */
export function isEventPast(event: Event, now: number = Date.now()): boolean {
  if (event.status === "past") return true;
  const endMs = event.end
    ? new Date(event.end).getTime()
    : new Date(event.start).getTime() + 86_400_000;
  return endMs < now;
}

export function isoDateKey(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
