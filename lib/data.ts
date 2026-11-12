import { TEAM_NAME } from "./site";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * SOURCE OF TRUTH
 *
 * Every figure below is verified by team leadership. Two standing rules:
 *
 *  1. Nothing here is estimated, rounded for effect, or inferred. Where a value
 *     is unconfirmed it is marked TODO and the element that would carry it is
 *     omitted from the page rather than filled with something plausible. This
 *     site is read by sponsors and prospective members; an invented figure is a
 *     promise the team then has to keep.
 *  2. The American-team claim is always qualified to the SOV class. Appalachian
 *     State won the Multi-Occupant class outright, so an unqualified
 *     "highest-placing American team" claim is contestable. See `sovClaim`.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type HeroSlide = {
  photo: keyof typeof import("./photos").photos;
  /** Optional small label above the headline, e.g. "2026 Car". */
  eyebrow?: string;
  headline: string;
  ctaLabel: string;
  ctaHref: string;
};

export const heroSlides: HeroSlide[] = [
  {
    photo: "headOnCockpit",
    headline: "We build a car to race across the country.",
    ctaLabel: "About Us",
    ctaHref: "/about",
  },
  {
    photo: "pinesSideProfile",
    headline: "Meet Sakura, our 2026 car.",
    ctaLabel: "Learn More About Our Vehicle",
    ctaHref: "/cars",
  },
  {
    photo: "pitSponsorTent",
    headline: "Help us cross the finish line.",
    ctaLabel: "Become a Sponsor",
    ctaHref: "/sponsors",
  },
];

/**
 * The only phrasings cleared for the American-team result. Any new copy that
 * makes this claim must keep "SOV" or "Single-Occupant Vehicle" adjacent to it.
 */
export const sovClaim = {
  short: "#1 American SOV team",
  long: "the #1 American team in the Single-Occupant Vehicle class",
};

export const statStrip = [
  { value: "#1", label: "American SOV team · ASC 2026" },
  { value: "4th", label: "SOV class overall" },
  // Official miles: 1,749.4 at ASC + 840.1 at FSGP (271 laps of the 3.1-mile
  // track).
  { value: "2,589.5", label: "Official race miles · ASC + FSGP 2026" },
  { value: "~50", label: "Students" },
];

export const milestone =
  "At the 2026 American Solar Challenge we were the #1 American team in the Single-Occupant Vehicle class, finishing 4th in the class and covering 1,749.4 official miles from Minneapolis to Amarillo. We were the only American SOV team to complete the entire base route.";

export type TimelineEntry = {
  year: string;
  title: string;
  description: string;
};

/**
 * 2024 has no verified entry of its own. Left out rather than filled: the
 * previous copy credited Sockeye as the team's first self-built car, which
 * leadership has since corrected.
 */
export const timeline: TimelineEntry[] = [
  {
    year: "2023",
    title: "Founded",
    description: "The team is founded at the University of Washington.",
  },
  {
    year: "2025",
    title: "Formula Sun Grand Prix",
    description:
      "Sockeye finishes 6th in the SOV class and wins Rookie of the Year in the team's first competition, qualifying the team for the 2026 American Solar Challenge.",
  },
  {
    year: "2026",
    title: "American Solar Challenge",
    description:
      "Sakura, the first car the team designed from the ground up, races the Formula Sun Grand Prix and then the American Solar Challenge, finishing as the top American team in the SOV class and 4th overall.",
  },
];

/**
 * The team's own account of why it exists. Originally leadership's words;
 * reworked with leadership's approval for the redesign (2026-11). Change only
 * with their sign-off.
 */
export const about = {
  mission: `${TEAM_NAME} exists to design and race the most efficient solar car we can, and to develop exceptional engineers along the way. Students own every system on the car, from the custom battery management system to the composite chassis, and see their work tested over hundreds of miles of public road. Each season, we aim for a faster car and stronger engineers.`,

  /**
   * Two paragraphs, so this is an array and the renderer maps it.
   *
   * The case for solar, framed as efficiency and how the team performs.
   * Deliberately generic: no figures tied to one car, so it stays true when
   * the next car replaces Sakura.
   */
  whySolar: [
    "A solar car runs on a fixed budget: whatever sunlight lands on its panels. No team gets more of it than any other. What separates the field is how much each team can do with it, and that comes down to efficiency: how cleanly the car moves through the air, how little it weighs, and how little energy it loses between the sun and the road.",
    "That is the problem we work on, car after car. Every design decision gets tested against physics and then against hundreds of miles of open road, and the results are public. We measure ourselves by how we perform when it counts, and we keep finding more efficiency to make the next car faster and go further on the same sunlight.",
  ],

  whatMakesUsDifferent: `${TEAM_NAME} was founded in 2023, when few people were willing to back an unproven idea. It took its first car, Sockeye, from the start of design to the starting line in eleven months, less than half the two years most teams take, and earned Rookie of the Year. The following year, in its first cross-country endurance race, it finished as ${sovClaim.long}. When the car needed a trailer to cross the country, or funding fell short, our community stepped up every time. That support is the real strength behind everything this team has achieved.`,

  whereWeAreHeaded:
    "Every season, we aim to build a faster, more efficient car than the last, and to send stronger engineers out into industry. Our long-term goal is the Bridgestone World Solar Challenge in Australia, the most demanding solar race. Until then, we will keep competing at the American Solar Challenge and the Formula Sun Grand Prix, using each race to push our engineering further and to build the team that will one day race in Australia.",
};

export type SubTeamProject = { name: string; description: string };

/**
 * Three subteams, not four. Telemetry & Strategy and Business & Outreach were
 * never separate teams.
 *
 * `projects` drives the expanding panel on the Team page. A subteam with no
 * projects renders as a plain card that does not open — which is Business's
 * current state, deliberately, until its content is supplied.
 *
 * The source material listed a number of open positions per project. Those are
 * omitted on purpose and must not be reintroduced: headcounts go stale the
 * moment someone joins, and a stale number on a recruiting page reads as a
 * closed door.
 */
export type SubTeam = {
  name: string;
  description?: string;
  projects?: SubTeamProject[];
  /** Sits apart from the project list, closing the panel. */
  closing?: string;
};

export const subTeams: SubTeam[] = [
  {
    name: "Mechanical",
    projects: [
      {
        name: "Aeroshell",
        description:
          "Aerodynamics drives a solar car's efficiency. The aeroshell is the car's outer body, shaped to package everything inside with as little drag as possible. The work covers CFD optimization, surface modeling and composites.",
      },
      {
        name: "Chassis",
        description:
          "The chassis is the backbone of the car. Ours has been built from carbon-fiber sandwich panels, and we are moving toward more complex carbon layups. The project goes deep into carbon-fiber composites: hardpoints, molds and layup.",
      },
      {
        name: "Front/Rear Suspension",
        description:
          "Suspension design decides how the car handles and drives. The work covers suspension geometry in CAD, load and failure simulation in FEA, and engineering drawings for manufacturing.",
      },
      {
        name: "Array Hinge",
        description:
          "The array hinge opens the car for access and lets the team tilt the solar array toward the sun while charging. Designing its four-point hinge and linkages is a demanding geometry problem.",
      },
      {
        name: "Topshell and Canopy",
        description:
          "The topshell and canopy are another composites project for the top surface of the car. The topshell mounts the solar panels, along with a hinging canopy for driver access.",
      },
      {
        name: "Driver Occupancy",
        description:
          "The driver cell has many constraints due to regulations and safety, as well as a handful of subcomponents such as a pedal box, seatbelts, steering wheel, roll cage, and more.",
      },
      {
        name: "Electrical Integration",
        description:
          "Electrical integration is the car's nervous system. Working with the electrical team and other mechanical subsystems, it designs the enclosures, mounting brackets and wiring routes that connect the electronics to the rest of the car.",
      },
      {
        name: "Battery Enclosure",
        description:
          "The battery enclosure houses the battery pack, battery management system and cooling, and has to mount into the car in a very specific way. It is also one of the most safety-critical structures on the car. The team works closely with the electrical team to keep the battery fitted, protected and working properly.",
      },
      {
        name: "Accessory Tools and Integration",
        description:
          "A race team needs tools around the car: wheel-changing equipment, custom car jacks, and trailer upgrades such as shelving and work surfaces. This project builds them.",
      },
    ],
    closing:
      "We are looking for dedicated students who are eager to learn and want to work as part of a team.",
  },
  {
    name: "Electrical",
    projects: [
      {
        name: "Steering Wheel",
        description:
          "The steering wheel is the primary interface between the driver and the solar car. It provides crucial telemetry to the driver and places control of various lights, a horn, cruise control, and several other features at the driver's fingertips. This is a cross-functional team of electrical and mechanical engineers working together to redesign our current steering wheel with the aim of making it lighter and more practical.",
      },
      {
        name: "Driver Interface",
        description:
          "The driver interface combines the functionalities of our current telemetry and button interface boards. It enables the driver to control the low voltage and high voltage power distribution systems, drive mode select, emergency shutdown, and various other car functions. It sits on our main CAN bus and transmits vital telemetry to our ground team via a cellular TX/RX chip.",
      },
      {
        name: "Body Controls",
        description:
          "The body controls team works with the motor controller, lighting system, and horn. Most of their work will revolve around developing a new printed circuit board to control these components. Additional work includes development and optimization of exterior LEDs and calibration of our motor controller settings.",
      },
      {
        name: "HV Power Distribution",
        description:
          "This team works on our HV/LV power distribution system. They will develop a new power distribution board, Battery Management System, MPPT collector, and will be responsible for testing high-current conductors to ensure they meet safety regulations. Additional work will include development of a custom Maximum Power Point Tracker.",
      },
      {
        name: "Array",
        description:
          "The photovoltaic array is the heart of the solar car. This team designs, builds, encapsulates and optimizes the array that powers it.",
      },
      {
        name: "Software/Firmware",
        description:
          "Firmware and software are everywhere on the solar car. Firmware needs to be written for our embedded systems. Software needs to be written for our custom telemetry dashboard and to optimize race strategy.",
      },
    ],
  },
  // No project list supplied for Business yet, so this card still does not
  // expand. It does need a description though: beside two cards that open into
  // full project lists, a bare name plate reads as broken. This is the
  // subteam's own blurb from the apply page rather than anything invented, and
  // it says what Business does instead of announcing that the card is
  // unfinished — the application is live, so nothing here should imply the
  // subteam is not taking people.
  {
    name: "Business",
    description:
      "Sponsorship, outreach, and everything that keeps the team funded.",
  },
];

export type SpotlightCard = {
  title: string;
  description: string;
  photo: keyof typeof import("./photos").photos;
};

export const spotlightCards: SpotlightCard[] = [
  {
    title: "Leadership",
    description:
      "Students run the team, and every lead is responsible for real deadlines and a real team.",
    photo: "soloWalkTrack",
  },
  {
    title: "Hands-On Engineering",
    description:
      "Students take every system on the car through design, build and testing, then see it proven in competition.",
    photo: "wiringCloseup",
  },
  {
    title: "Careers",
    description:
      "Alumni now work at Blue Origin, SpaceX, Boeing, Tesla, Hendrick Motorsports, Archer and Alaska Airlines.",
    photo: "pitSponsorTent",
  },
  {
    title: "Cross-Disciplinary Teams",
    description:
      "Roughly 50 members across three subteams. Engineers work next to business students on the same car.",
    photo: "pitCrewThree",
  },
];

/**
 * Joining the team. Published as given — the hours figure in particular is
 * deliberately not softened.
 *
 * TODO, all outstanding: full list of majors and departments represented plus
 * a count; headcount per subteam; recruiting timeline, application process and
 * deadlines; two or three member quotes with name, major, class year and role.
 */
export const joining = {
  hours:
    "At least 20 hours a week, and more during build crunch and race week.",
  experience:
    "None. If you stick with it and take the initiative to learn, you can pick up everything you need here.",
  firstQuarter:
    "A crash course across the whole program, from mechanical to electrical to strategy to race operations.",
};

/** Published as a plain list. Order as supplied. */
export const alumniEmployers = [
  "Blue Origin",
  "SpaceX",
  "Boeing",
  "Tesla",
  "T-Mobile",
  "Alaska Airlines",
  "Hendrick Motorsports",
  "Archer",
  "Electroimpact",
  "Teague",
  "Port of Seattle",
  "Aerotech",
  "ATS Automation",
  "CDM Smith",
  "Geo Engineers",
  "Puris Proteins",
];

export type LeadershipMember = {
  name: string;
  role: string;
  tbd?: boolean;
};

/**
 * There is no faculty advisor at present, so there is no advisor row. Do not
 * reinstate one without a name from leadership.
 */
export const leadership: LeadershipMember[] = [
  { name: "Rudy Heredia-Jantz", role: "President" },
  { name: "Elijah Yan", role: "Mechanical Lead" },
  { name: "Richie Nadolny", role: "Electrical Lead" },
  { name: "Caoilin Krathaus", role: "Admin Lead" },
  { name: "Izzy Lavoie", role: "Business Lead" },
];

export const cars = {
  sakura: {
    name: "Sakura",
    number: "86",
    result: `${sovClaim.short} · 4th in SOV class · 2026 American Solar Challenge`,
    /** Why the name, and why the car exists in the shape it does. */
    description:
      "Sakura is named for the cherry blossoms on the UW campus. A rule change that raised the allowed solar array area from 4 m² to 6 m² meant starting from a blank sheet, and the result was a three-wheeled, bullet-shaped body carrying 386 cells over a carbon-fiber sandwich chassis. Across the Formula Sun Grand Prix and the American Solar Challenge, it drove 2,589.5 official race miles without a major failure.",
  },
  sockeye: {
    name: "Sockeye",
    result: "2025 Formula Sun Grand Prix · 6th in SOV class · Rookie of the Year",
    description:
      "Sockeye raced the 2025 Formula Sun Grand Prix, finishing 6th in the Single-Occupant Vehicle class and winning Rookie of the Year in the team's first competition. Sakura carries a similar chassis design forward; the suspension, aeroshell, electrical system and solar array are all new.",
    // TODO: Sockeye's car number. #86 previously appeared here but that number
    // belongs to Sakura. The badge stays off the showcase until confirmed.
  },
};

export type SpecCallout = {
  label: string;
  value: string;
  detail: string;
};

/** The five headline numbers. Full breakdown lives in `sakuraSpecs`. */
export const carSpecs: SpecCallout[] = [
  {
    label: "Solar Array",
    value: "386 cells",
    detail:
      "386 Maxeon cells across 6 m², assembled by students, peaking at 1,540 W. The array tilts so the team can angle it toward the sun while the car charges.",
  },
  {
    label: "Battery",
    value: "5.25 kWh",
    detail:
      "A lithium-ion pack of about 50 lb, built from Samsung 45T cells.",
  },
  {
    label: "Motor",
    value: "5 kW",
    detail:
      "A Mitsuba hub motor rated at 2 kW and peaking at 5 kW, driven by a KLS 8080N controller. Highway capable at 75 mph.",
  },
  {
    label: "Body",
    value: "3 wheels",
    detail:
      "A three-wheeled bullet body developed over multiple CFD iterations, on a carbon sandwich panel chassis with a steel roll cage.",
  },
  {
    label: "Weight",
    value: "460 lb",
    detail: "Total vehicle mass, without a driver.",
  },
];

export type SpecGroup = {
  group: string;
  rows: { label: string; value: string }[];
};

/** Full published specification for Sakura. */
export const sakuraSpecs: SpecGroup[] = [
  {
    group: "Solar Array",
    rows: [
      { label: "Cells", value: "386 Maxeon" },
      { label: "Array area", value: "6 m²" },
      { label: "Peak power", value: "1,540 W" },
      { label: "Strings / MPPTs", value: "4 / 4" },
      { label: "Array", value: "Tiltable" },
    ],
  },
  {
    group: "Battery & Electrical",
    rows: [
      { label: "Chemistry", value: "Lithium ion" },
      { label: "Capacity", value: "5.25 kWh" },
      { label: "Pack mass", value: "~50 lb" },
      { label: "BMS", value: "Custom, designed in house" },
      { label: "Low-voltage system", value: "Fully custom, designed in house" },
    ],
  },
  {
    group: "Motor & Drivetrain",
    rows: [
      { label: "Motor", value: "Mitsuba hub motor" },
      { label: "Rated power", value: "2 kW" },
      { label: "Peak power", value: "5 kW" },
      { label: "Controller", value: "KLS 8080N" },
    ],
  },
  {
    group: "Aerodynamics & Body",
    rows: [
      { label: "Wheels", value: "3" },
      { label: "Body", value: "Carbon bullet aeroshell" },
      { label: "Chassis", value: "Carbon sandwich panel" },
      { label: "Safety structure", value: "Steel roll cage" },
    ],
  },
  {
    group: "Mass & Dimensions",
    rows: [
      { label: "Mass", value: "460 lb" },
      { label: "Length", value: "5.7 m" },
      { label: "Width", value: "1.5 m" },
      { label: "Height", value: "0.9 m" },
    ],
  },
  {
    group: "Suspension & Brakes",
    rows: [
      { label: "Front", value: "Double wishbone" },
      { label: "Rear", value: "Swing arm" },
      { label: "Brakes", value: "Regenerative, hydraulic for redundancy" },
      { label: "Tires", value: "Bridgestone Enliten" },
    ],
  },
  {
    group: "Performance",
    rows: [
      { label: "Top speed", value: "75 mph, highway capable" },
      { label: "Race average", value: "30 mph across both competitions" },
      { label: "Range, battery only", value: "178 miles" },
      { label: "Range, clear day", value: "466 miles" },
      { label: "Efficiency", value: "29.8 miles per kWh" },
    ],
  },
];

/** How the car gets made, including what the team does not make itself. */
export const build = {
  timeline:
    "Design starts in October and freezes in December. The rolling chassis is complete by February, parts arrive through June, and final assembly takes about a month.",
  hours: "7,000",
  cost: "$120,000",
  costNote:
    "The largest line items are the aeroshell, the solar array and the battery cells.",
  /** The unqualified "everything in house" claim was never true. This replaces it. */
  headline:
    "Every system, designed by students.",
  software: ["SolidWorks", "KiCad", "Saturn PCB", "Kenesto"],
  facilities: ["UW Mechanical Shop", "UW composites shop"],
  boards:
    "Every circuit board on the car is student-designed: high-voltage power distribution, telemetry, driver interface, drivetrain control, lights and the steering wheel.",
};

export type StageResult = {
  stage: string;
  /** Where the stage finished: a stage point, or Amarillo for the last. */
  end: string;
  place?: string;
  miles: string;
  note?: string;
};

/** 2026 results. Every number here is from the official scoring. */
export const season2026 = {
  event: "Electrek American Solar Challenge 2026",
  className: "Single Occupant Vehicle",
  route: "Minneapolis to Amarillo, down the Great River Road and Route 66",
  place: "4th",
  headline: `The #1 American team in the SOV class, and 4th overall`,
  official: [
    { label: "Official miles", value: "1,749.4" },
    { label: "Official time", value: "58:41:43" },
    { label: "Average speed", value: "30.1 mph" },
  ],
  milesNote:
    "Base route 1,547.0 miles plus a 217.4 mile loop, less 15.0 miles of deductions.",
  completedBaseRoute: true,
  /** The strongest single line available, and fully verified. */
  onlyAmerican:
    "We were the top American team in the SOV class and finished 4th overall. We were also the only American SOV team to finish the race; every other one trailered to a checkpoint.",
  ahead: ["KU Leuven, Belgium", "TU Delft, Netherlands", "ÉTS Montréal, Canada"],
  stages: [
    { stage: "Stage 1", place: "4th", miles: "787.1 miles", note: "Zero deductions", end: "Edwardsville, IL" },
    { stage: "Stage 2", place: "4th", miles: "411.3 miles", end: "Carthage, MO" },
    { stage: "Stage 3", place: "5th", miles: "400.4 miles", end: "Elk City, OK" },
    { stage: "Stage 4", miles: "150.6 miles", note: "41.5 mph average", end: "Amarillo, TX" },
  ] satisfies StageResult[],
  field:
    "29 SOV teams entered. 25 made it onto the track, 13 qualified for the American Solar Challenge, and 4 completed the whole race.",
  qualifier:
    "At the 2026 Formula Sun Grand Prix qualifier we placed 4th in the SOV class over 271 laps, with a fastest lap of 3:44 on a 3.1-mile track.",
  // TODO: exact wording of the Spirit of the Event award and the design award
  // must be pulled from the ASC website before either is published. No
  // approximate award title goes on this site.
};

/** The scrutineering story, told as leadership tells it. */
export const raceStory = {
  reliability: {
    title: "Then it just kept going",
    body: "Sakura drove 2,589.5 official race miles across the Formula Sun Grand Prix and the American Solar Challenge combined, and completed both competitions without a single major failure.",
  },
};

export type BigNumber = { value: string; label: string };

/**
 * The stats band. Grouped for legibility only — every figure is verified.
 *
 * Mileage is official miles only: 1,749.4 at ASC and 840.1 at FSGP (271 laps
 * of the 3.1-mile track), 2,589.5 combined. Odometer totals (2,438.8 at ASC)
 * are not published.
 */
export const bigNumbers: { group: string; items: BigNumber[] }[] = [
  {
    group: "The Season",
    items: [
      { value: "#1", label: "American SOV team, ASC 2026" },
      { value: "4th", label: "SOV class overall" },
      { value: "1,749.4", label: "Official ASC miles" },
      { value: "58:41:43", label: "Official time" },
      { value: "30.1", label: "Average mph" },
      { value: "3:44", label: "Fastest lap, 3.1 mile track" },
      { value: "271", label: "Laps at FSGP 2026" },
      { value: "4 of 29", label: "SOV teams finished the race" },
    ],
  },
  {
    group: "The Car",
    items: [
      { value: "386", label: "Solar cells" },
      { value: "1,540", label: "Watts peak solar" },
      { value: "5.25", label: "kWh battery" },
      { value: "460", label: "Pounds" },
      { value: "178", label: "Miles on battery alone" },
    ],
  },
  {
    group: "The Team",
    items: [
      { value: "7,000", label: "Build hours" },
      { value: "$120,000", label: "To build the car" },
      { value: "11", label: "Months, first design cycle" },
      { value: "~50", label: "Members" },
      { value: "3", label: "Years since founding" },
    ],
  },
];

/**
 * How a season works, as three gates. Counts are the 2026 Single-Occupant
 * Vehicle field: 29 entered, 25 reached the track, 13 qualified, 4 finished.
 */
export const raceFormat = {
  lede: "Solar car racing tests efficiency and reliability as much as speed. Every team has to clear three stages, and most of the field drops out along the way.",
  entered: "29",
  steps: [
    {
      title: "Pass tech",
      count: "25",
      countLabel: "of 29 teams reached the track",
      body: "Before any racing, judges inspect every car in a process called scrutineering. They check it against the regulations, confirm it is roadworthy, and run dynamic tests of braking and handling.",
    },
    {
      title: "Qualify on the track",
      count: "13",
      countLabel: "qualified for the cross-country race",
      body: "The Formula Sun Grand Prix is a multi-day race on a closed circuit. Only teams that qualify there may start the American Solar Challenge.",
    },
    {
      title: "Finish the race",
      count: "4",
      countLabel: "completed the full race",
      body: "The American Solar Challenge runs in daily stages over more than 1,500 miles of public road. In 2026 it ran from Minneapolis to Amarillo along the Great River Road and Historic Route 66, as an official Route 66 Centennial project.",
    },
  ],
};

/**
 * Sponsors. Most of this page is still outstanding — see the TODO block. What
 * is here is verified; nothing is filled in to make the page look finished.
 *
 * TODO, all required before this page can go live:
 *   - Full sponsor list with correct legal names and tier assignments
 *   - The tier structure with dollar amounts and per-tier benefits
 *   - Sponsorship contact email
 *   - Whether a sponsorship packet PDF exists to link
 */
export const sponsors = {
  whyPartner:
    "Partner logos go on the car itself. In 2026 that car covered 1,749.4 official race miles on public roads from Minneapolis to Amarillo and finished as the top American entry in the Single-Occupant Vehicle class.",
  /**
   * What partnering includes. Deliberately NOT attached to dollar tiers: the
   * tier structure is not finalized, so these read as what every partner gets.
   *
   * This replaces the old single line, which said sponsors receive a sticker on
   * the car. That was the placeholder answer to the same question and it now
   * contradicts the first item below, so it is gone rather than kept beside it.
   */
  benefits: [
    "Your logo on the car",
    "Direct access to hire from the team",
    "Your logo on team merchandise",
    "Your logo on this site",
    "A feature post on our Instagram",
  ],
  needMost:
    "Funding and donated materials help most right now.",
  bestStory:
    "Donated materials go straight into the car. Our most valuable gift so far was a set of composite sandwich panels for the chassis, the structure the whole car is built around.",
};

export const contact = {
  /*
   * The team has moved out of The 8 makerspace in McMahon Hall.
   *
   * TODO: add the full street address for the MEB Annex. Building and campus
   * only for now — street number, street, city, state and ZIP are still needed
   * and are deliberately NOT guessed here. Anything that needs a mailable
   * address (shipping for donated materials, an invoice footer, structured
   * data) is blocked on this.
   */
  location: "MEB Annex, University of Washington",
  eventLine: "To request the car at your event, email us.",
};
