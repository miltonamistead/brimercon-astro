export type Service = {
  slug: string;
  name: string;
  shortName: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  bullets: string[];
  body: string[];
  /**
   * One entry per topic the live page gives its own H2 (PLAN.md section 3d rule 6).
   * Headings follow the H2 rules: service or query wording, sentence case, under 60
   * characters, no colon split, no em dash, and roughly half carrying a place name.
   */
  sections: { heading: string; copy: string }[];
  /** Live gives "Common issues we resolve" its own H2, so it stays its own section. */
  commonIssues?: { heading: string; copy: string }[];
  process?: { step: string; copy: string }[];
  whyUs?: { heading: string; copy: string }[];
  /**
   * When true, the why-us block renders as the numbered steps row (the same
   * .steps styling as the process block) instead of the dashed points list.
   * Water-heaters only; every other service keeps the shared points rendering.
   */
  whyUsNumbered?: boolean;
  /**
   * Headings for the shared blocks. Written per service rather than templated from the
   * service name, for the same reason town headings are written per town: interpolating
   * a name into one string puts the identical frame on every page. Each service also
   * tunes its own place-name ratio here to stay near half (PLAN.md section 3d rule 3).
   */
  headings: {
    commonIssues: string;
    process: string;
    whyUs: string;
    emergency: string;
    reviews: string;
    towns: string;
    faqs: string;
    related: string;
    map: string;
  };
  faqs: { question: string; answer: string }[];
  related: string[];
  /**
   * ISO date (YYYY-MM-DD) the page content was last substantively updated.
   * Rendered as "Last updated" on the page and as dateModified in schema.
   * Set only on pages actually edited; never backfilled for show.
   */
  updated?: string;
};

/** The reasons live gives on every service page. Same block, same words. */
const WHY_BRIMER = [
  { heading: "Clean work", copy: "We protect floors, cabinetry, and finishes while we work, and leave the area tidy." },
  { heading: "Clear options", copy: "You understand the problem, the choices, and the cost before anything starts." },
  { heading: "Mountain-home experience since 1997", copy: "Nearly three decades on Truckee and North Lake Tahoe plumbing. Altitude, seasonal use, and hard water are normal conditions here, not edge cases." },
  { heading: "Licensed and local", copy: "CA CSLB License #1149344, and the crew is our own people. Wes and Zach work these houses every day, not contractors sent in from out of town." },
];

export const services: Service[] = [
  {
    slug: "water-heaters",
    name: "Water Heaters",
    shortName: "Water heaters",
    title: "Water Heater Repair, Installation & Replacement | Truckee",
    description:
      "Water heater repair, replacement, and installation in Truckee and North Lake Tahoe. Tank and tankless sized for altitude. Call 530-587-0733.",
    h1: "Water heater repair and installation in Truckee and North Lake Tahoe",
    summary:
      "Tank and tankless repair, replacement, and annual maintenance sized for mountain-home altitude and cold inlet water.",
    bullets: [
      "Repair and replacement for tank and tankless units",
      "High-altitude configuration for Truckee elevations",
      "Annual flush, anode, and safety-valve service",
      "Diagnosis before any recommendation",
    ],
    body: [
      "Water heaters in Truckee and around North Lake Tahoe work harder than the same equipment at sea level. Groundwater arrives cold for much of the year, elevation changes combustion on gas units, and seasonal vacancy lets sediment settle in tanks that sit unused for weeks. Repair, replacement, and tankless conversions all start from those conditions.",
      "We diagnose first. A leaking tank, a failed thermocouple, a tankless error code, or a unit that never recovered after a long vacancy each has a different next step. You get options before work starts. We protect floors and closets, then verify hot water at the fixtures before we leave.",
      "Permits, when required, run through the Town of Truckee or the applicable California county building department. You get a clear recommendation and a price after we see the unit and the home.",
    ],
    sections: [
      {
        heading: "Tank water heater repair in Truckee",
        copy: "Tanks are still the most common choice in mountain homes, and they take the most abuse here. No hot water, lukewarm output, a popping or rumbling tank, and pilot or ignition failures are the usual winter calls. Hard water shortens anode life and sediment insulates the burner from the water it is meant to heat. We test the unit, name the actual failure, and tell you whether a repair is honest or whether you are about to pay twice. A replacement needs altitude-ready combustion or the right electric configuration, venting that suits the house, and sizing for real fixture demand rather than a catalog default.",
      },
      {
        heading: "Tankless water heaters at Tahoe altitude",
        copy: "Tankless suits seasonal homes and houses with high simultaneous demand, because there is no standby loss while nobody is there. But cold inlet water and thinner air both change the sizing math, and a unit specified for sea level will disappoint at 6,000 feet. We size for the fixture count the house actually has, confirm the gas supply can feed it, descale when water quality calls for it, and will tell you plainly when a tank is the better answer.",
      },
      {
        heading: "Annual water heater maintenance and flushing",
        copy: "A yearly visit covering a sediment flush, an anode check, a temperature and pressure valve test, and a look at venting and shutoff valves is the cheapest way to catch a tank before it soaks a closet. It matters most in houses that sit empty between visits, where a slow failure has weeks to become a floor replacement.",
      },
      {
        heading: "Water heater cost and timeline in Truckee",
        copy: "What a water heater job costs comes down to a short list: tank or tankless, the size your home needs, gas or electric, the venting route, and whether the install needs code upgrades like an expansion tank, a drain pan, or seismic strapping. Access matters too. A unit in an open garage is a different job than one boxed into a tight closet. Most straightforward tank replacements are done in half a day. Tankless conversions take longer because gas sizing, venting, and condensate all get touched. Permit inspections add calendar days but not labor days, and we handle the permit side so you do not have to chase it. You get the full price before we start, after we have seen the unit and the home.",
      },
      {
        heading: "Tank or tankless for your Tahoe home",
        copy: "Tankless wins for seasonal homes and houses with high simultaneous demand, because there is no standby loss while nobody is there. Tanks win on simplicity, lower upfront cost, and tolerance for hard water neglect. The honest answer depends on fixture count, fuel, venting, and how the house is used across the year. We size both options for your home and lay out the tradeoffs plainly, including the cases where a tank is the better answer.",
      },
      {
        heading: "Water heaters and Tahoe winters",
        copy: "Winter is when water heaters fail here. Cold inlet water makes every unit work harder, vacation homes come back to life with tanks full of settled sediment, and a slow leak in an empty house has weeks to become a floor replacement before anyone notices. If your home sits empty, know where the main shutoff is before the first freeze, and consider a smart leak shutoff on the water heater line. An annual fall service visit, covering a flush, an anode check, and a valve test, catches most failures before they happen.",
      },
    ],
    commonIssues: [
      {
        heading: "No hot water or temperature that keeps changing",
        copy: "Thermostat failures, sediment buildup, or burner problems, and often a unit that has just come back from weeks of sitting unused.",
      },
      {
        heading: "Tank leaks and corrosion",
        copy: "Mineral-rich mountain water wears the anode rod and then the tank. Catching it early is the difference between a swap and a water-damage claim.",
      },
      {
        heading: "Pilot light and ignition failures",
        copy: "High-altitude combustion and seasonal shutdowns are hard on ignition components. We diagnose rather than guess at parts.",
      },
      {
        heading: "Sediment buildup and rising bills",
        copy: "Hard water deposits sit between the burner and the water, so the unit runs longer for less hot water. An annual flush prevents most of it.",
      },
      {
        heading: "Tankless error codes and flow problems",
        copy: "Tankless units are sensitive to water quality and flow rate. We read the code, find the cause, and restore consistent output.",
      },
    ],
    process: [
      { step: "We diagnose", copy: "We inspect the unit, test components, and find the root cause before recommending anything." },
      { step: "You choose", copy: "You get a clear repair or replace recommendation with the price, and no pressure either way." },
      { step: "We work clean", copy: "We protect floors and finishes, work efficiently, and keep you posted while we do it." },
      { step: "We verify", copy: "We confirm proper operation, check for leaks, and leave the area as we found it." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Common water heater problems we fix",
      process: "What happens when we arrive",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "Get hot water back on in Truckee",
      reviews: "What homeowners say about water heater work",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Water heater questions we get asked",
      related: "Related plumbing services",
      map: "Where we service water heaters around Tahoe",
    },
    faqs: [
      {
        question: "How long do water heaters last in mountain homes?",
        answer:
          "Tank units often last 8 to 12 years here; hard water and altitude can shorten that. Tankless units often last 15 to 20 years with regular descaling. Annual inspections catch failures early.",
      },
      {
        question: "Should I switch from a tank to a tankless water heater?",
        answer:
          "It depends on usage, home size, fuel, venting, and whether the house sits empty. We give honest pros and cons for your house rather than a one-size pitch.",
      },
      {
        question: "Do you service all water heater brands?",
        answer:
          "Yes. We service and install major tank and tankless brands commonly found in Truckee and North Lake Tahoe homes.",
      },
      {
        question: "Should I repair or replace my water heater?",
        answer:
          "It comes down to age, the failure, and what a repair buys you. A young tank with a failed thermocouple is a repair. A ten year old tank with a leaking seam is a replacement. We diagnose first and tell you honestly when a repair means paying twice.",
      },
      {
        question: "How much does water heater replacement cost in Truckee?",
        answer:
          "It depends on tank or tankless, size, fuel type, venting, and whether the install needs code upgrades like expansion tanks or new venting. We price it after seeing the unit and the home.",
      },
      {
        question: "How often should I flush my water heater in Truckee?",
        answer:
          "Once a year is the right cadence here. Hard mountain water lays down sediment faster than soft city water, and seasonal vacancy lets it settle undisturbed. Annual flushing protects efficiency and the tank itself.",
      },
      {
        question: "Why does my water heater run out faster in winter?",
        answer:
          "Groundwater arrives much colder in winter, so the unit has to work through a bigger temperature rise for every gallon. That is normal, but if recovery has gotten noticeably worse year over year, sediment or a failing component is usually the cause.",
      },
      {
        question: "How long does a water heater last at Truckee altitude?",
        answer:
          "Roughly 8 to 12 years for a tank, often on the shorter end here. Cold inlet water, hard water sediment, and altitude stress on gas burners all shorten life compared to sea level. If yours is past 8 years and acting up, have it looked at before it fails into a closet or garage.",
      },
      {
        question: "Does Truckee hard water damage water heaters?",
        answer:
          "Yes. Mineral-heavy water leaves sediment in the tank that insulates the burner from the water, makes the unit work harder, and eats anode rods faster. An annual flush and anode check is the cheapest defense. In homes with very hard water we will tell you honestly when a softener is worth discussing.",
      },
      {
        question: "Tank or tankless for a vacation home that sits empty?",
        answer:
          "It depends on how the house is used. Tankless has no standby loss during months of vacancy, which suits seasonal homes. Tanks are simpler, cost less upfront, and tolerate hard water neglect better. We size both for the house and lay out the tradeoffs, including the cases where a tank is the better answer.",
      },
      {
        question: "My water heater is in an unheated garage. Is that a problem?",
        answer:
          "It can be. An unheated garage in a Truckee winter can drop below freezing, which risks the unit and the lines feeding it. Insulating the lines, keeping some heat in the space, and knowing where the shutoff is all help. When we replace a unit in that setup we talk through freeze protection as part of the job.",
      },
      {
        question: "Do I need a permit to replace a water heater in Truckee?",
        answer:
          "Usually yes. The Town of Truckee and the county building departments treat water heater replacement as permitted work, and the inspection confirms venting, seismic strapping, and code details are right. We handle the permit side as part of the replacement so you do not have to chase it.",
      },
      {
        question: "Why does my water heater run out so fast in winter?",
        answer:
          "Cold inlet water. Truckee groundwater arrives far colder in winter, so the unit works longer to reach temperature and the tank depletes faster. A unit sized for summer conditions can feel undersized by January. When we size replacements we size for winter inlet temperatures, not the catalog default.",
      },
      {
        question: "What is that popping noise from my water heater?",
        answer:
          "Sediment boiling. Mineral-heavy Truckee water leaves sediment on the tank bottom, and water trapped under it flashes to steam with a popping sound. It means the tank needs flushing and the anode checked. Left alone it overheats the tank bottom and shortens the unit's life.",
      },
      {
        question: "Can you move my water heater to a different spot?",
        answer:
          "Often yes, during remodels or when the current location causes problems. Moving a unit means new water, gas or electric, venting, and drain routing, all to code with permits. We look at the proposed spot and tell you plainly whether the move is straightforward or more trouble than it is worth.",
      },
    ],
    related: ["tankless-water-heaters", "gas-services", "frozen-burst-pipes", "smart-leak-shutoff"],
    updated: "2026-10-22",
  },
  {
    slug: "tankless-water-heaters",
    name: "Tankless Water Heaters",
    shortName: "Tankless water heaters",
    title: "Tankless Water Heater Installation | Truckee & Tahoe",
    description:
      "Tankless water heater installation and replacement in Truckee and North Lake Tahoe. Sized for altitude and cold inlet water. Call 530-587-0733.",
    h1: "Tankless water heater installation in Truckee and North Lake Tahoe",
    summary:
      "Endless hot water with no standby loss, sized for mountain altitude, cold groundwater, and the way Tahoe homes are actually used.",
    bullets: [
      "Tankless installation, replacement, and conversions",
      "Sizing corrected for altitude and cold inlet water",
      "Gas line and venting upgrades when the house needs them",
      "Descaling and annual maintenance for hard water",
    ],
    body: [
      "A tankless water heater fits a lot of Truckee and North Lake Tahoe homes, especially seasonal ones. There is no tank of hot water sitting and cooling while nobody is there for weeks, and high demand households stop running out. But the sizing math that works at sea level does not work at 6,000 feet, and cold groundwater narrows the margin further.",
      "We start with the house, not the catalog. Fixture count, simultaneous use, the gas supply available, venting routes, and water quality all decide which unit is honest and which one will disappoint. If a tank is the better answer for your home, we will tell you that instead.",
      "Conversions from tank to tankless sometimes need a larger gas line, new venting, or a condensate drain. We price the whole job after seeing the home, and we verify hot water at every fixture before we leave.",
    ],
    sections: [
      {
        heading: "Tankless water heater installation in Truckee",
        copy: "Most installs here are conversions from an aging tank, and the house decides how simple that is. We confirm the gas meter and line can feed the unit at full fire, plan a venting route that suits the structure, and handle condensate where the unit produces it. You get a clear scope and price before anything is disconnected, and the old unit is hauled away.",
      },
      {
        heading: "Sizing a tankless unit for Tahoe altitude",
        copy: "Thinner air derates gas combustion and cold inlet water demands a bigger temperature rise, so a unit rated for a sea level home can fall short here. We size from your fixture count and realistic simultaneous use, then confirm against the manufacturer's altitude guidance. An undersized tankless is the most common disappointment we are called to fix.",
      },
      {
        heading: "Tankless vs tank for seasonal Tahoe homes",
        copy: "Seasonal vacancy is where tankless earns its keep, because there is no standby heat loss during the weeks nobody is home. Tanks still win on simplicity and lower upfront cost, and in homes with modest demand the math can favor them. We lay out both honestly for your house rather than pitching one answer.",
      },
      {
        heading: "Tankless maintenance and descaling",
        copy: "Hard mountain water leaves scale inside any tankless heat exchanger, and scale is what kills efficiency and triggers error codes. An annual descale and inspection keeps output steady and stretches the life of the unit. It is a short visit and the cheapest insurance a tankless owner can buy.",
      },
      {
        heading: "Tankless cost and timeline in Truckee",
        copy: "A like for like tankless swap, where the gas supply and venting already suit the unit, is typically a one day job. A conversion from a tank usually takes longer because the gas line, venting, and condensate drain all need attention, and each of those is priced on what your house actually needs. What moves the number: the unit size your fixtures demand, the length and route of the venting, whether the gas meter and line can feed full fire, and permit and inspection fees. We price the whole job after the assessment, so the number you approve is the number you pay.",
      },
      {
        heading: "Cold inlet water and the sizing math",
        copy: "Tankless output is rated at a stated temperature rise, and Tahoe groundwater arrives much colder than the test conditions assume. That shrinks the real world flow rate, sometimes by a third or more in winter. Add thinner air derating combustion, and a unit that looks generous on paper can fall short at 6,000 feet. We size from your fixture count and realistic simultaneous use, then check against the manufacturer's altitude guidance. If the math says two units or a different approach, we tell you before you buy anything.",
      },
      {
        heading: "How to estimate your peak demand",
        copy: "The sizing question has a simple answer you can work out before anyone visits. List the fixtures that could run at the same time on a busy morning, then add up their flow. A shower runs about 2 gallons per minute, a dishwasher about 1.5, a washing machine about 2 to 3, a kitchen faucet about 1.5 to 2, and a bathroom faucet about 1. Add the ones that run together and you have your peak demand in gallons per minute. Then remember the Tahoe catch. A unit rated at a warm weather temperature rise delivers less when the inlet water is at its winter coldest, and thinner air derates gas combustion at our elevation. We take your number, correct it for winter inlet temperature and altitude, and check it against the manufacturer guidance before recommending a unit. If the math says the house needs more than one unit, or a tank is the better answer, we say so before you buy anything.",
      },
      {
        heading: "Tankless descaling in hard mountain water",
        copy: "Scale is the slow killer of tankless units here. Mineral deposits coat the heat exchanger, efficiency drops, and the unit starts throwing error codes. Annual descaling keeps output steady and is the difference between a unit that lasts twenty years and one that struggles at ten. It is a short visit, and for homes with the hardest water we will tell you honestly if a softener belongs in the conversation.",
      },
    ],
    commonIssues: [
      {
        heading: "Cold water sandwich and temperature swings",
        copy: "Usually a sizing or flow issue, sometimes a recirculation question. We find the cause rather than swapping parts.",
      },
      {
        heading: "Error codes and shutdowns",
        copy: "Tankless units protect themselves when something is wrong. We read the code, trace it to scale, venting, gas supply, or sensors, and fix the root cause.",
      },
      {
        heading: "Scale buildup from hard water",
        copy: "Mineral deposits coat the heat exchanger and choke performance. Regular descaling prevents most of it.",
      },
      {
        heading: "Unit undersized for the house",
        copy: "A tankless that cannot keep up at full demand was specified wrong, often for sea level. We assess honestly whether the unit or the sizing is the problem.",
      },
      {
        heading: "Ignition failures at altitude",
        copy: "Combustion components work harder in thin air. We diagnose ignition problems instead of guessing.",
      },
    ],
    process: [
      { step: "We assess", copy: "We look at demand, gas supply, venting, and water quality, and confirm tankless is right for the house." },
      { step: "You choose", copy: "You get a clear recommendation and price for the whole job, including any gas or venting work." },
      { step: "We install clean", copy: "We protect the work area, mount and plumb the unit, and handle venting and condensate properly." },
      { step: "We verify", copy: "We commission the unit, confirm hot water at every fixture, and walk you through basic care." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Tankless problems we fix in Truckee",
      process: "What a tankless install looks like",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "Talk to us about going tankless",
      reviews: "What homeowners say about tankless work",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Tankless questions we get asked",
      related: "Related plumbing services",
      map: "Tankless installs across our Truckee service area",
    },
    faqs: [
      {
        question: "Is a tankless water heater worth it in Truckee?",
        answer:
          "Often yes for seasonal homes and high demand households, because there is no standby loss while the house sits empty. For modest, year round demand a tank can still be the better value. We size the answer to your house.",
      },
      {
        question: "How long do tankless water heaters last?",
        answer:
          "Typically 15 to 20 years with regular descaling, roughly twice a tank in mountain conditions. Skipping maintenance shortens that considerably.",
      },
      {
        question: "Can you convert my tank to tankless?",
        answer:
          "Usually. Most conversions need a gas supply check and new venting, and some need a condensate drain. We confirm all of it during the assessment so the price has no surprises.",
      },
      {
        question: "Do tankless units need yearly maintenance?",
        answer:
          "Yes, especially here. Annual descaling and inspection counter hard water scale and keep the unit running at full output.",
      },
      {
        question: "Do tankless water heaters work during a power outage?",
        answer:
          "No. Tankless units need electricity for ignition, controls, and freeze protection, so they shut down when the power goes out, just like any modern gas appliance. If outages are common at your home, that is part of the tank versus tankless conversation.",
      },
      {
        question: "How much does tankless water heater installation cost in Truckee?",
        answer:
          "It depends on the unit size your home needs, the gas supply available, venting routes, and whether the job is a swap or a conversion from a tank. Conversions that need gas or venting upgrades cost more. We price the whole job after an assessment.",
      },
      {
        question: "What size tankless do I need for my Tahoe home?",
        answer:
          "It depends on fixture count, how many run at once, and how cold your inlet water gets. Cold groundwater and altitude both shrink real world output, so Tahoe homes often need a larger unit than the same house at sea level. We size from your actual demand.",
      },
      {
        question: "How do I figure out what size tankless my house needs?",
        answer:
          "Add up the fixtures that run at the same time on a busy morning. A shower is about 2 gallons per minute, a dishwasher about 1.5, a washing machine about 2 to 3. The total is your peak demand. Then correct it for Tahoe conditions, because cold inlet water and altitude both shrink what a unit delivers. We run that math with you during the assessment and check it against the manufacturer guidance, so the unit you buy is the unit your house actually needs.",
      },
      {
        question: "Can a tankless handle two showers at once here?",
        answer:
          "A properly sized unit can, but winter inlet water narrows the margin. That is why we size from realistic simultaneous use rather than the brochure rating. An undersized unit is the most common tankless disappointment we fix.",
      },
    ],
    related: ["water-heaters", "gas-services", "smart-leak-shutoff"],
  },
  {
    slug: "winterization",
    name: "Home Winterization",
    shortName: "Winterization",
    title: "Home Winterization & Pipe Protection | Truckee & Tahoe",
    description:
      "Plumbing winterization for Tahoe second homes and cabins. Pipe draining, freeze protection, and shutoff setup in Truckee and Tahoe. Call 530-587-0733.",
    h1: "Plumbing winterization for Truckee and North Lake Tahoe second homes",
    summary:
      "Protect vacant homes from freeze damage with pipe draining, fixture protection, and water shutoff setup before winter arrives.",
    bullets: [
      "Full and partial winterization for seasonal homes",
      "Pipe draining, blowouts, and fixture antifreeze",
      "Main shutoff location and smart shutoff setup",
      "Spring start-up and de-winterization",
    ],
    body: [
      "Most burst pipe emergencies in Truckee happen in houses that sat empty. A weekend cabin that goes quiet in October and is not seen again until December is exactly where a small freeze becomes a flooded first floor. Winterization is the autumn visit that prevents the midwinter disaster.",
      "We walk the whole plumbing system: supply lines, hose bibs, toilets, traps, the water heater, and any crawlspace or exterior runs. Pipes are drained or blown clear, fixtures get antifreeze where it belongs, and the main shutoff is confirmed working and shown to you. What stays pressurized and what does not is a decision we make with you, not for you.",
      "Book before the first hard freeze, and ask us about spring start-up. Recommissioning in spring means fixtures are refilled, the water heater is brought back properly, and everything is checked before the season starts.",
    ],
    sections: [
      {
        heading: "Winterizing a second home in Truckee",
        copy: "Seasonal homes are the highest risk properties we see, because a freeze has weeks to do its work unnoticed. A full winterization drains the supply system, protects every fixture and trap, and leaves the house in a state where a cold snap is a non event. If you visit through winter, a partial winterization keeps essential plumbing live while protecting everything else.",
      },
      {
        heading: "What a full plumbing winterization includes",
        copy: "Water off at the main and the system drained, compressed air through the lines where needed, antifreeze in toilets and traps, the water heater drained or set correctly, hose bibs and exterior lines cleared, and every shutoff tagged and tested. You get a written record of what was done and what state each fixture was left in.",
      },
      {
        heading: "Partial winterization for homes with heat left on",
        copy: "Some owners keep minimal heat running all winter. That helps but it is not a plan: furnaces fail and power goes out. A partial winterization protects the vulnerable runs, exterior walls, and crawlspace pipes while keeping kitchens and baths usable, so a heating failure does not become a plumbing failure.",
      },
      {
        heading: "Spring start-up and de-winterization in Tahoe",
        copy: "In spring we reverse the process: refill the system slowly, check every joint and valve as pressure returns, bring the water heater back into service, and confirm fixtures run clean. Catching a winter casualty at start-up beats discovering it at the first summer visit.",
      },
    ],
    commonIssues: [
      {
        heading: "Burst pipes in vacant homes",
        copy: "The classic Tahoe second home disaster. A freeze that nobody sees for weeks, then water running through floors and ceilings.",
      },
      {
        heading: "Traps drying out over winter",
        copy: "Unused drains let their trap seals evaporate, inviting sewer gas into the house. Antifreeze in traps prevents it.",
      },
      {
        heading: "Water heater freeze damage",
        copy: "A tank left full in an unheated space can split. Draining or proper vacation setup avoids a spring replacement.",
      },
      {
        heading: "Hose bibs and exterior lines",
        copy: "The first things to freeze and the most forgotten. Clearing them is part of every winterization we do.",
      },
      {
        heading: "Crawlspace pipes with no heat",
        copy: "Low, unconditioned runs freeze first. We identify them during the walkthrough and protect or drain them.",
      },
    ],
    process: [
      { step: "We walk the home", copy: "We map every fixture, shutoff, hose bib, and vulnerable run so nothing is missed." },
      { step: "You choose", copy: "Full or partial winterization based on how you use the home through winter, with a clear price." },
      { step: "We winterize", copy: "Drain, blow out, antifreeze, tag, and document. The house is left freeze safe." },
      { step: "Spring start-up", copy: "We recommission in spring, checking every joint as pressure returns." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Freeze damage we prevent in Truckee",
      process: "What a winterization visit looks like",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "Winterize before the first hard freeze",
      reviews: "What homeowners say about winterization",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Winterization questions we get asked",
      related: "Related plumbing services",
      map: "Winterization visits across the Truckee region",
    },
    faqs: [
      {
        question: "When should I winterize my Tahoe home?",
        answer:
          "Before the first sustained freeze, which usually means October. Late bookings fill fast once temperatures drop, so earlier is better.",
      },
      {
        question: "Should I drain my pipes or just leave the heat on?",
        answer:
          "Heat alone is not a plan. Furnaces fail and power goes out, and a heating failure becomes a plumbing failure within hours at Tahoe temperatures. Draining removes the risk entirely.",
      },
      {
        question: "How much does winterization cost?",
        answer:
          "It depends on the size of the home, fixture count, and whether you need full or partial winterization. We price it after a walkthrough so there are no surprises.",
      },
      {
        question: "Can pipes still freeze in a winterized home?",
        answer:
          "A properly winterized system has no water left to freeze in the drained runs. That is the point of the visit, and why we document every fixture's state.",
      },
      {
        question: "What temperature should I leave my vacant Truckee home at in winter?",
        answer:
          "The common guidance is around 55 degrees, but heat alone is not a winterization plan. Furnaces fail and power goes out, and at Tahoe temperatures pipes freeze within hours. A drained system does not care what the thermostat says.",
      },
      {
        question: "Can I winterize my plumbing myself?",
        answer:
          "You can shut off the main and drain what you can reach, but proper winterization means clearing every line, protecting every trap and fixture, and confirming the water heater is handled. Missed runs are the ones that burst. A professional visit once a year is cheap insurance.",
      },
    ],
    related: ["frozen-burst-pipes", "smart-leak-shutoff", "water-heaters", "home-plumbing-inspection"],
  },
  {
    slug: "drain-cleaning",
    name: "Drain Cleaning",
    shortName: "Drain cleaning",
    title: "Drain Cleaning & Clog Removal | Truckee & Tahoe",
    description:
      "Drain cleaning and clog removal in Truckee and North Lake Tahoe. Kitchen, bathroom, and laundry drains cleared right. Call 530-587-0733.",
    h1: "Drain cleaning and clog removal in Truckee and North Lake Tahoe",
    summary:
      "Slow or backed up drains cleared without damage to your pipes, and honest diagnosis when a clog keeps coming back.",
    bullets: [
      "Kitchen, bathroom, and laundry drain clearing",
      "Recurring clog diagnosis, not just symptom relief",
      "Buildup and root assessment for older lines",
      "Clean work, verified flow before we leave",
    ],
    body: [
      "A slow drain is usually a warning, not the problem itself. In Truckee and North Lake Tahoe homes we see the same culprits again and again: kitchen grease that solidifies in cold crawlspace runs, hair and soap in bathroom lines, and older cabins where decades of buildup have narrowed cast iron and galvanized pipe.",
      "We clear the blockage and then look for why it happened. A drain that clogs in the same spot twice is telling you something about the pipe, and clearing it a third time without asking is how a small job becomes a Saturday emergency.",
      "Chemical drain cleaners are not the answer. They rarely clear a real blockage, they can damage older pipes and finishes, and they make the eventual professional visit harder. Call before the bottle, not after.",
    ],
    sections: [
      {
        heading: "Drain cleaning in Truckee",
        copy: "We clear kitchen, bathroom, laundry, and floor drains with the right cable and head for the pipe, not a one size approach. Shoe covers on, drop cloths down, and we run water to verify full flow before we pack up. If the line has a deeper problem, you hear about it plainly with options.",
      },
      {
        heading: "Kitchen drain clogs and grease buildup",
        copy: "Grease goes down liquid and comes back solid, especially in runs through cold crawlspaces. Garbage disposals grind food finer but do not make grease disappear. We clear the line and tell you what habits are feeding it, because a cleared grease clog without a habit change is a repeat visit.",
      },
      {
        heading: "Bathroom and laundry drain blockages",
        copy: "Hair, soap, and lint are the usual suspects, and they compact over time into something a plunger cannot move. Slow tubs, standing shower water, and gurgling sinks are the early signs. We clear them and check the venting when drainage is sluggish across multiple fixtures.",
      },
      {
        heading: "When a drain keeps clogging in Tahoe homes",
        copy: "Repeat clogs in the same drain point to the pipe, not the clog: bellies that hold water, root intrusion at joints, or pipe narrowed by decades of scale. We say so honestly and lay out the real fix instead of selling you another clearing.",
      },
    ],
    commonIssues: [
      {
        heading: "Slow draining sinks and tubs",
        copy: "Buildup narrowing the line over time. Clearing restores flow; we check whether buildup or pipe condition is the deeper cause.",
      },
      {
        heading: "Kitchen sink backing up",
        copy: "Usually grease solidified downstream, sometimes a disposal feeding a line that was already marginal. We clear it and address the cause.",
      },
      {
        heading: "Standing water in showers",
        copy: "Hair and soap compacted in the trap arm or beyond. Quick to clear, worth checking for venting issues if it recurs.",
      },
      {
        heading: "Gurgling drains",
        copy: "Air struggling past a partial blockage, or a venting problem. We find which one before clearing.",
      },
      {
        heading: "The same drain clogging again",
        copy: "The clearest signal the pipe needs attention, not just the clog. We diagnose the line honestly.",
      },
    ],
    process: [
      { step: "We diagnose", copy: "We find the blockage and check whether the pipe itself is the reason it keeps happening." },
      { step: "You choose", copy: "Clearing now, a deeper fix, or both, with a clear price before work starts." },
      { step: "We clear", copy: "The right cable and head for your pipe, with floors and finishes protected." },
      { step: "We verify", copy: "We run water and confirm full drainage before we leave." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Drain problems we clear in Truckee",
      process: "What a drain cleaning visit looks like",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "Get your drains flowing in Truckee",
      reviews: "What homeowners say about drain cleaning",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Drain cleaning questions we get asked",
      related: "Related plumbing services",
      map: "Drain cleaning across Truckee and North Tahoe",
    },
    faqs: [
      {
        question: "How much does drain cleaning cost?",
        answer:
          "It depends on the drain, the blockage, and how accessible the line is. We price it after seeing the drain so there are no surprises.",
      },
      {
        question: "Can I use chemical drain cleaner first?",
        answer:
          "We advise against it. Chemical cleaners rarely clear a real blockage, they can damage older pipes and fixture finishes, and they make the professional visit harder and less safe.",
      },
      {
        question: "Why does the same drain keep clogging?",
        answer:
          "Usually the pipe, not the clog: a belly holding water, roots at a joint, or decades of buildup narrowing the line. Clearing treats the symptom. We diagnose the pipe so you can decide on the real fix.",
      },
      {
        question: "What if the clog comes back after you clear it?",
        answer:
          "A quick recurrence tells us the blockage was not the whole story. Call us back and we will look deeper at the line itself rather than just clearing it again.",
      },
      {
        question: "What is the difference between drain snaking and hydro jetting?",
        answer:
          "Snaking cuts through a blockage with a cable, which is what we do. Hydro jetting blasts the line with high pressure water to scour the pipe walls. We do not offer hydro jetting. For most household clogs, a proper snaking plus diagnosing why it clogged is the right fix.",
      },
      {
        question: "How often should drains be professionally cleaned?",
        answer:
          "Most homes never need scheduled drain cleaning. Clean them when they slow down, and call sooner if the same drain clogs twice. Recurring clogs mean the pipe needs attention, not just another clearing.",
      },
      {
        question: "Why do drains clog more in vacation homes?",
        answer:
          "Grease and food residue sit in lines for weeks between visits and harden. Guest turnover means more use with less care than an owner gives. And a slow drain nobody is watching becomes a full blockage by the next trip. We see it most in rental-heavy areas like Northstar and Kings Beach.",
      },
      {
        question: "What causes slow drains in older Truckee homes?",
        answer:
          "Age and roots. Older Glenshire and Tahoe City homes can still have original drain lines that have bellied or cracked over decades of freeze-thaw ground movement. Tree roots find the joints. A camera inspection shows whether it is a simple clog or a line problem, and we will tell you which before quoting anything.",
      },
      {
        question: "Do you use cameras to find drain problems?",
        answer:
          "Yes. When a drain keeps clogging or the problem is past the trap, we run a camera to see the actual condition of the line. It takes the guessing out: you see what we see, and the fix matches the real problem instead of the assumed one.",
      },
      {
        question: "How do I keep drains clear between visits?",
        answer:
          "Keep grease out of the kitchen sink, run hot water after use, and use strainers in showers where hair is the usual culprit. In a vacation rental, a short note for guests about what not to put down the disposal prevents most calls. If a drain is slowing down, call before it stops.",
      },
      {
        question: "My rental guests keep clogging the kitchen sink. What actually helps?",
        answer:
          "A disposal that is properly sized and working, a clear note for guests about grease and food scraps, and a strainer in the drain. If it keeps happening with all of that in place, the line itself may be the problem and a camera inspection will show it. We work with property managers on exactly this.",
      },
      {
        question: "Why does my shower drain smell?",
        answer:
          "Usually a dry trap. In seasonal homes the water in unused traps evaporates over weeks, letting sewer gas up. Running each fixture for a minute refills them. If the smell persists with full traps, the venting may be the issue and that is worth a visit.",
      },
      {
        question: "Do you clear main sewer lines?",
        answer:
          "We clear drains inside the home and diagnose blockages out to the lateral connection. If the problem turns out to be in the sewer lateral to the street, we will show you what the camera found and help you find the right specialist rather than selling you a fix we are not built for.",
      },
    ],
    related: ["kitchen-bath-plumbing", "appliance-installation", "frozen-burst-pipes", "emergency-plumber"],
  },
  {
    slug: "leak-detection",
    name: "Leak Detection",
    shortName: "Leak detection",
    title: "Leak Detection & Repair | Truckee & Tahoe",
    description:
      "Hidden leak detection in Truckee and North Lake Tahoe. Find the source without tearing open walls. Call 530-587-0733.",
    h1: "Leak detection and repair in Truckee and North Lake Tahoe",
    summary:
      "We find hidden leaks and pin down the source before opening anything, so the repair is as small as the problem allows.",
    bullets: [
      "Hidden leak location with minimal intrusion",
      "Moisture source diagnosis, not guesswork",
      "Second-home leak checks after vacancy",
      "Smart shutoff pairing to catch the next one",
    ],
    body: [
      "A hidden leak rarely announces itself. It shows up as a water bill that climbed for no reason, a musty closet, a warm spot on a slab floor, or paint bubbling on a wall nobody looks at. In Tahoe second homes it can run for weeks between visits, which is how a pinhole becomes a mold remediation.",
      "We work inward from the symptoms. Water meter behavior, moisture readings, and systematic isolation narrow the location before any wall or floor is opened. The goal is always the smallest repair that actually fixes it, and you see the evidence before we cut.",
      "If your home sits empty, ask about pairing detection with a smart shutoff. Finding this leak matters; catching the next one automatically matters more.",
    ],
    sections: [
      {
        heading: "Hidden leak detection in Truckee homes",
        copy: "Slab leaks, pinholes behind walls, and slow supply-line seeps are the usual hidden culprits here. We confirm there is a leak first, using the meter and the symptoms, then narrow the location methodically. You get a diagnosis you can see, not a recommendation to open walls and hope.",
      },
      {
        heading: "Signs of a water leak in Tahoe second homes",
        copy: "Vacant homes hide leaks the longest. Stains on ceilings below bathrooms, warped flooring near kitchens, the sound of running water with everything off, and a water bill that does not match occupancy are the signals. After any vacancy, a walkthrough beats a surprise.",
      },
      {
        heading: "How we find leaks without tearing open walls",
        copy: "Detection starts non-invasive and works in stages. A meter test proves water is moving, isolating lines tells us which one it is on, and a pressure test confirms the section. Acoustic listening and thermal imaging then narrow the location, and moisture mapping shows how far water has traveled. Openings happen only where the evidence points, and only as large as the repair needs.",
      },
      {
        heading: "Yard and service line leaks",
        copy: "The line from the meter to the house can leak for months with nothing visible inside. The signs are a meter that spins with everything off, a damp patch or a lush strip in the yard, low pressure at the fixtures, or a bill that climbs in a vacant home. We trace the line before digging, so the repair opens one spot instead of a trench.",
      },
      {
        heading: "Gas line leak detection",
        copy: "If you smell gas, leave the house first and call Southwest Gas at 1-877-860-6020 or 911 from outside. Once the utility has made it safe, we trace the line. Pressure testing finds the section, and each joint is checked before the line goes back in service. Gas work is never guessed at, and it is never rushed.",
      },
      {
        heading: "Slab and crawlspace leaks in mountain homes",
        copy: "Homes on slabs and over crawlspaces hide leaks in the hardest places to look. Warm spots, damp soil under the house, and foundation staining are the tells. A shutoff test narrows it fast. Turn the house valve off and watch the meter. If it stops, the leak is inside the house. If it keeps moving, the line from the meter to the house is at fault. Once we find it, the repair is either a spot repair through one small opening or a reroute around the slab, and we show you the failed section we removed so you can see what happened. We trace these patiently, because digging in the wrong spot is the most expensive mistake in leak work.",
      },
    ],
    commonIssues: [
      {
        heading: "Water bill climbing with no explanation",
        copy: "The most common first sign of a hidden leak. A meter test confirms it in minutes.",
      },
      {
        heading: "Musty smells and wall staining",
        copy: "Moisture behind finishes announces itself slowly. We map how far it has spread before repairing.",
      },
      {
        heading: "Sound of running water with fixtures off",
        copy: "Water moving when nothing is on means a leak on a pressurized line. Isolation finds which one.",
      },
      {
        heading: "Warm spots on floors",
        copy: "A hot water line leaking under a slab telegraphs through the floor. We confirm before opening anything.",
      },
      {
        heading: "Recurring damp in the same area",
        copy: "Damp that returns after drying was never just surface moisture. We find the feed.",
      },
      {
        heading: "Low pressure and a damp patch in the yard",
        copy: "A service line leak between the meter and the house shows up outside first. We trace it before digging.",
      },
      {
        heading: "Meter moving after a hard freeze",
        copy: "A pipe that froze and split over winter starts leaking at the first thaw, often where nobody looks. A meter check after a hard freeze catches it before the bill does.",
      },
    ],
    process: [
      { step: "We confirm", copy: "Meter and symptom checks prove whether you have a leak and roughly what kind." },
      { step: "We narrow", copy: "Moisture mapping, isolation, and pressure testing pinpoint the line and the area before anything opens." },
      { step: "You choose", copy: "You see the evidence and get repair options with a clear price." },
      { step: "We repair", copy: "The smallest opening that fixes it, verified dry before we close up." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Hidden leaks we track down in Truckee",
      process: "What leak detection looks like",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "Suspect a hidden leak in Truckee",
      reviews: "What homeowners say about leak detection",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Leak detection questions we get asked",
      related: "Related plumbing services",
    },
    faqs: [
      {
        question: "What are the signs of a hidden water leak?",
        answer:
          "A water bill that climbs with no change in use, musty smells, staining on walls or ceilings, the sound of running water with everything off, and warm spots on floors. Any one of these is worth a meter test, which confirms a leak in minutes.",
      },
      {
        question: "How does professional leak detection work without tearing open walls?",
        answer:
          "We start non-invasive. A meter test proves water is moving, moisture mapping shows where it is going, and isolating lines tells us which one is leaking. Walls and floors are opened only where the evidence points, and only as much as the repair needs.",
      },
      {
        question: "How much does leak detection cost?",
        answer:
          "It depends on the symptoms, the size of the home, and how hidden the leak is. We price the diagnosis after seeing the situation, and the repair is quoted separately once we know the source.",
      },
      {
        question: "Can a small leak wait?",
        answer:
          "Small leaks do not stay small. Water works on wood, drywall, and flooring every hour it runs, and in a vacant home nobody notices for weeks. A quick diagnosis now is almost always cheaper than the repair later.",
      },
      {
        question: "Should I add a smart water shutoff after a leak?",
        answer:
          "It is the best protection against the next one, especially for second homes. A smart shutoff watches for abnormal flow around the clock and closes the main automatically. We install and set them up.",
      },
      {
        question: "How do I know if I have a hidden leak?",
        answer:
          "A water bill that climbs for no reason, a musty smell, warm spots on a floor, paint bubbling on a wall, or the sound of running water when nothing is on. In a second home, the first sign is often damage discovered on arrival. Any one of those is worth a call.",
      },
      {
        question: "Can a leak go unnoticed in a vacation home for months?",
        answer:
          "Easily, and that is when small leaks become big repairs. A supply line failure in an empty house runs until somebody walks in. That is why we recommend a monitored shutoff for seasonal homes: it watches flow continuously and closes the main on its own when something is wrong.",
      },
      {
        question: "What does leak detection involve?",
        answer:
          "We narrow it down systematically: meter tests to confirm water is moving, acoustic listening for pressurized leaks, thermal imaging for hot lines and wet areas, and moisture meters to map how far water traveled. You get the location of the leak and the options for repair, not a guess.",
      },
      {
        question: "My water bill spiked but I do not see any water. What now?",
        answer:
          "Start with the meter. Turn everything off and watch it: if it moves, water is going somewhere. Check toilets with dye or by listening, then look at the water heater and under sinks. If the meter moves and you cannot find it, that is a hidden leak and we find those. Call 530-587-0733.",
      },
      {
        question: "Do frozen pipes cause hidden leaks when they thaw?",
        answer:
          "Yes, and spring is when we find them. A pipe that froze and split over winter starts leaking at the first thaw, often inside a wall or crawl space where nobody looks. If your home sat through a hard winter, a spring check of the crawl space and under-sink areas catches it early.",
      },
      {
        question: "Should I install a smart shutoff on my main water line?",
        answer:
          "For a seasonal home, yes, it is the single most useful protection you can add. It monitors flow, pressure, and temperature around the clock, shuts the water off automatically when it detects a problem, and alerts your phone. We install and set them up, and show you how the alerts work before we leave.",
      },
      {
        question: "Can you find leaks under a concrete slab?",
        answer:
          "Yes. Pressurized slab leaks give themselves away through acoustic listening equipment and thermal imaging for hot lines, plus meter tests to confirm. We pinpoint the location so the repair opens the smallest possible area, then lay out repair options including rerouting around the slab when that is the smarter answer.",
      },
      {
        question: "How do I check for a leak when I arrive at my second home?",
        answer:
          "Read the meter when you arrive, with everything off, and photograph the dial. Read it again after fifteen minutes. If the number moved, water is going somewhere. Turn the house valve off and check once more. If the meter stops, the leak is inside. If it keeps moving, the line from the meter to the house is at fault. Call us with what you found and we take it from there.",
      },
      {
        question: "Do you detect gas line leaks?",
        answer:
          "Yes, once the situation is safe. If you smell gas, leave the house first and call Southwest Gas at 1-877-860-6020 or 911 from outside. After the utility has made it safe, we pressure test the line to find the section and check each joint before the line goes back in service.",
      },
    ],
    related: ["smart-leak-shutoff", "frozen-burst-pipes", "kitchen-bath-plumbing", "repiping", "emergency-plumber"],
  },
  {
    slug: "emergency-plumber",
    name: "Emergency Plumber",
    shortName: "Emergency plumber",
    title: "Emergency Plumber in Truckee & North Lake Tahoe",
    description:
      "Emergency plumber in Truckee and North Lake Tahoe, open 24 hours. Burst pipes, major leaks, gas smells, no water. Call 530-587-0733.",
    h1: "Emergency plumber in Truckee and North Lake Tahoe",
    summary:
      "Burst pipes, major leaks, gas odors, and no-water calls get priority. Two-hour arrival windows, and a clear plan before work starts.",
    bullets: [
      "Burst pipes and major leaks prioritized",
      "Gas odor response and line shutdowns",
      "Two-hour arrival windows, never vague",
      "Open 24 hours, every day",
    ],
    body: [
      "Plumbing emergencies do not wait for business hours, and neither do we. We are open 24 hours, every day, and emergency calls jump the schedule. When you call, you get a two-hour arrival window, not a vague promise.",
      "While you wait: know where your main water shutoff is, and turn it off if water is running where it should not be. If you smell gas, leave the house and call from outside. We will talk you through the immediate steps on the phone.",
      "Day or night, call 530-587-0733. If we miss you, leave a message, and emergency messages are returned first. What counts as an emergency is simple: water going where it should not, gas you can smell, or no water at all.",
    ],
    sections: [
      {
        heading: "What counts as a plumbing emergency in Truckee",
        copy: "A burst pipe, a leak you cannot stop, sewage backing into the house, the smell of gas, and a complete loss of water all qualify. A dripping faucet or a slow drain does not, and we will tell you honestly which one you have and schedule accordingly.",
      },
      {
        heading: "Burst pipe emergency response in Tahoe",
        copy: "Shut the main off first if you can do it safely, then call. We arrive in a two-hour window, stop the damage, and make the repair. Winter bursts in vacant homes are our most common emergency call, which is why we push winterization so hard in autumn.",
      },
      {
        heading: "Gas odor calls in North Lake Tahoe",
        copy: "If you smell gas, get out and call from outside. We respond to gas odors as emergencies, day or night: the line gets shut down, the source gets found, and nothing is turned back on until it is safe. Do not try to locate a gas leak yourself.",
      },
      {
        heading: "What to do while you wait for us",
        copy: "Turn off the main water if water is escaping, move valuables away from the wet area, and kill power to anything the water is reaching. Do not touch anything electrical that is wet. We will guide you by phone until the truck arrives.",
      },
      {
        heading: "Emergency help for second homes and vacation rentals",
        copy: "Most of our emergency calls come from houses nobody is living in. A pipe lets go in an empty house in January and runs until a neighbor notices or the owner arrives for a ski weekend. If you own a second home here, know where the main shutoff is before you need it, keep our number with the house information, and consider a monitored shutoff that closes the main on its own. When the call comes, we coordinate with caretakers and property managers for access and keep the owner updated by phone.",
      },
      {
        heading: "Night and weekend plumbing emergencies in Truckee",
        copy: "We are open 24 hours, every day. If something goes wrong at night, shut the main water off if water is escaping, leave the house and call 911 if you smell gas, then call us at 530-587-0733. If we miss you, leave a message with the address and what is happening, and emergency messages are returned first. The steps above stop most damage while help is on the way.",
      },
      {
        heading: "What emergency plumbing costs in Truckee",
        copy: "Emergency work is priced for the urgency and the disruption: a call that pulls a tech off scheduled work, the severity of the damage, how accessible the problem is, and whether parts are on the truck or need sourcing. Water damage multiplies everything, which is why shutting the main off fast saves money twice. You get a clear written price before work starts, the same as any other visit, and if the scope changes once we are in there we talk it through first.",
      },
      {
        heading: "Why mountain plumbing emergencies are different",
        copy: "In the city, an emergency is an inconvenience. Here it is often a vacant house filling with water for days before anyone knows. Freeze-thaw cycles split pipes in walls nobody opens, altitude and hard water kill water heaters younger, and second homes mean the owner is hours away when it happens. That is why our emergency process starts on the phone: shutting off water, coordinating with caretakers, and stopping damage before the truck arrives matter as much as the repair itself.",
      },
    ],
    commonIssues: [
      {
        heading: "Burst pipes",
        copy: "Shut the main, call us, and keep clear of the water. We stop it and repair it.",
      },
      {
        heading: "Major leaks you cannot stop",
        copy: "A supply line that will not quit. The main shutoff is your first tool; we are the second.",
      },
      {
        heading: "Sewage backing up",
        copy: "Stop using water immediately and call. Backups are a health issue, not a wait-and-see issue.",
      },
      {
        heading: "Smell of gas",
        copy: "Leave the house and call from outside. We treat every gas odor as urgent, day or night.",
      },
      {
        heading: "No water at all",
        copy: "A frozen main, a failed well component, or a supply break. We diagnose and restore.",
      },
    ],
    process: [
      { step: "You call", copy: "You reach us at 530-587-0733, 24 hours a day, every day. Emergency calls jump the schedule." },
      { step: "We give a window", copy: "A two-hour arrival window, and phone guidance for what to do right now." },
      { step: "We stop the damage", copy: "First priority is always stopping water, gas, or sewage from doing more harm." },
      { step: "We repair", copy: "Then the actual fix, with a clear price before work starts." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Emergencies we answer in Truckee",
      process: "What happens on an emergency call",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "Plumbing emergency right now in Truckee",
      reviews: "What homeowners say about emergency calls",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Emergency plumbing questions we get asked",
      related: "Related plumbing services",
    },
    faqs: [
      {
        question: "What should I do first in a plumbing emergency?",
        answer:
          "Stop the damage first. Turn off the main water shutoff if water is escaping, get out and call from outside if you smell gas, and stop using water if sewage is backing up. Then call us at 530-587-0733 and we will guide you until we arrive.",
      },
      {
        question: "How fast can you get to me?",
        answer:
          "Emergency calls jump the schedule and you get a two-hour arrival window, not a vague promise. We are open 24 hours, every day. If we miss your call, leave a message and emergency calls are returned first.",
      },
      {
        question: "Do emergency calls cost more?",
        answer:
          "Emergency work is priced for the urgency, the scheduling disruption, and the after-hours reality of the job. You get a clear price before work starts, the same as any other visit.",
      },
      {
        question: "What is your main water shutoff and where is it?",
        answer:
          "It is the valve that stops all water entering your home, usually near where the water line enters the house, in a garage, closet, or crawlspace access. If you do not know where yours is, ask us on any visit and we will show you. It is the single most useful thing to know in an emergency.",
      },
      {
        question: "What do I do if a pipe bursts in the middle of the night?",
        answer:
          "Shut the main water off first if you can do it safely. Move valuables away from the water and do not touch anything electrical that is wet. Then call us at 530-587-0733. We are open 24 hours, every day. If we miss you, leave a message with the address and what is happening, and emergency messages are returned first. If water is actively damaging the house and you cannot stop it, call a restoration company as well so drying starts before we arrive.",
      },
      {
        question: "I smell gas. What should I do?",
        answer:
          "Leave the house right away and call from outside. Call 911 or Southwest Gas first, then call us at 530-587-0733, day or night. Do not turn lights on or off, do not light anything, and do not try to find the leak yourself. We treat every gas odor as urgent: the line gets shut down, the source gets found, and nothing is turned back on until it is safe.",
      },
      {
        question: "My vacation home has a leak and I am hours away. Can you help?",
        answer:
          "Yes, this is a call we get often. If you have a caretaker or property manager nearby, we coordinate with them for access. If the main shutoff is accessible and labeled, we can talk someone through shutting it off by phone. Call 530-587-0733 with the address, how to get in, and what you know. The sooner the water stops, the smaller the repair.",
      },
      {
        question: "How do Tahoe winters cause plumbing emergencies?",
        answer:
          "Hard freezes split pipes in unheated crawl spaces and exterior walls, especially in homes that sat empty. When the thaw comes, the splits open and water runs until somebody walks in. Heavy snow can also shift exterior lines and bury cleanouts. Most winter emergencies we see started as a freeze weeks earlier, which is why fall winterization matters more than any emergency response.",
      },
      {
        question: "Should I call you or my property manager first?",
        answer:
          "If water is running where it should not be, call us first at 530-587-0733. Stopping the water cannot wait for a callback chain. Then loop in your property manager so they know what is happening at the house. We work with managers across Truckee and North Lake Tahoe regularly and will keep them in the picture.",
      },
      {
        question: "What is an emergency and what can wait until morning?",
        answer:
          "Water going where it should not, gas you can smell, sewage backing up, and no water at all are emergencies. A dripping faucet, a slow drain, a running toilet, or a water heater that is limping but working can wait for a scheduled visit. If you are unsure, call and describe it. We will tell you honestly which one you have.",
      },
      {
        question: "Do you handle emergencies in Tahoe Donner, Northstar, and Kings Beach?",
        answer:
          "Yes. Emergency calls get priority across our whole service area: Truckee, Tahoe Donner, Donner Lake, Glenshire, Northstar, Kings Beach, Tahoe City, Olympic Valley, and the rest of North Lake Tahoe. You get a two-hour arrival window wherever you are.",
      },
      {
        question: "What should I tell you when I call about an emergency?",
        answer:
          "The address, how to get in (gate codes help), where the water or gas issue is, whether the main shutoff is off, and a callback number. The more of that you have ready, the faster we move. If you do not know where the main shutoff is, tell us and we will find it when we arrive.",
      },
      {
        question: "How do I shut off the water to my whole house?",
        answer:
          "Find the main shutoff where the water line enters the house, often in the garage, a closet, or at a crawl space access. Turn it clockwise until it stops. Some Truckee homes also have a curb stop at the street, but the inside valve is the one to know. If you own a second home here, learn where it is before an emergency, not during one. Ask us on any visit and we will show you.",
      },
      {
        question: "What if sewage is backing up into the house?",
        answer:
          "Stop using all water immediately: no flushing, no laundry, no showers. Sewage coming up through tubs or floor drains is a health issue, not a wait-and-see issue, and every gallon used makes it worse. Call 530-587-0733. We prioritize backup calls for exactly that reason.",
      },
      {
        question: "What if my water heater is leaking badly?",
        answer:
          "Find the cold water shutoff on top of the unit and turn it clockwise, then turn the unit itself off: the gas valve to pilot or off on a gas unit, the breaker off on electric. Put towels or a pan under it and call 530-587-0733. A leaking tank cannot be repaired, only replaced, so the sooner we see it the sooner hot water is back.",
      },
      {
        question: "A pipe burst in my rental while guests are there. What do I tell them?",
        answer:
          "Tell them to shut the main water off if they can find it, stop using water, and stay clear of any electrical that is wet. Then call us at 530-587-0733 with the address and access details. We handle guest-occupied emergencies regularly and will coordinate with you and your property manager so the guests are not left guessing.",
      },
      {
        question: "How do I find my main water shutoff?",
        answer:
          "Start where the water line enters the house: usually the garage, a utility closet, or a crawl space access. Look for a round wheel handle or a lever on the largest pipe. In condos it may be in a utility closet or behind an access panel. Turn it clockwise to close. If you cannot find it, call us on any visit and we will locate it with you.",
      },
      {
        question: "What if I cannot find the shutoff during an emergency?",
        answer:
          "Call us at 530-587-0733 and keep looking while we talk. There is sometimes a second valve at the water heater or where the line enters. As a last resort the curb stop at the street shuts everything off, but it needs a special key. We carry one, and finding your inside shutoff is the first thing we do on arrival.",
      },
      {
        question: "Is a running toilet an emergency?",
        answer:
          "No, but it is not nothing either. A running toilet can waste a large amount of water, which matters on a metered Tahoe bill. Shut the toilet supply valve behind it to stop the waste and schedule a visit. If water is also leaking onto the floor, that part is urgent.",
      },
      {
        question: "My heat is out. Is that a plumbing problem?",
        answer:
          "Sometimes. If your hot water comes from a water heater we service, or a leak is affecting heating equipment, call us. If your heat runs through a boiler or radiant system, that is outside our work and you need an HVAC contractor. Describe the system when you call and we will tell you honestly whether it is ours.",
      },
      {
        question: "What do I do about water damage after the leak is stopped?",
        answer:
          "Document everything with photos before cleanup for your insurance. Get air moving and call a restoration company for drying if flooring or drywall got wet: mold starts fast in a closed-up house. We handle the plumbing repair and coordinate with restoration people when the job needs both.",
      },
      {
        question: "Should I try to fix a burst pipe myself?",
        answer:
          "Shutting the main off yourself is exactly right. Beyond that, a repair clamp can slow a pinhole leak temporarily, but a proper repair needs the pipe cut back to sound material and joined correctly, especially with freeze-weakened pipe. A bad repair fails at the next cold snap. Call 530-587-0733 and we will do it once, properly.",
      },
    ],
    related: ["frozen-burst-pipes", "water-heaters", "gas-services", "leak-detection"],
  },
  {
    slug: "frozen-burst-pipes",
    name: "Frozen & Burst Pipes",
    shortName: "Frozen pipes",
    title: "Frozen & Burst Pipe Repair | Truckee & Tahoe",
    description:
      "Emergency frozen and burst pipe repair in Truckee and North Lake Tahoe. Safe thawing, burst repairs, winterization, and freeze prevention. Call 530-587-0733.",
    h1: "Frozen and burst pipe repair in Truckee and North Lake Tahoe",
    summary:
      "Emergency response, controlled thawing, burst repair, and winterization for mountain homes in Truckee and North Lake Tahoe.",
    bullets: [
      "Burst lines and active leaks stopped and repaired",
      "Controlled thawing, never an open flame",
      "Repair or replace the failed section cleanly",
      "Winterization and freeze-prevention follow-up",
    ],
    body: [
      "Freeze events are a normal winter risk at this elevation: crawl-space runs, hose bibs, and vacant houses that were not shut down. If a pipe is frozen or already open, call 530-587-0733. Shut the main if you can do it safely. Do not use a torch.",
      "We locate the failure, thaw only when it is safe, stop the water, and repair the damaged section. After the emergency we can talk insulation on exposed runs, and whether a smart shutoff belongs on the main.",
      "Burst pipes, active leaks, and no water all come to the same number, whether the house is in Truckee, Donner Lake, Tahoe City, Kings Beach, or Olympic Valley: 530-587-0733. If you smell gas, leave the house and call the gas utility first, then call us.",
    ],
    sections: [
      {
        heading: "Emergency burst pipe repair in Truckee",
        copy: "When a line lets go, the first job is stopping the water. Shut the main if you can reach it safely and call 530-587-0733. On site we contain the leak, work out how far the water travelled, and repair or replace the failed section properly rather than patching it to get through the week.",
      },
      {
        heading: "When to call right away, and what can wait until morning",
        copy: "Active water where it should not be, a burst line, and no water at all during a cold snap are call right away problems. Shut the main if you can reach it safely and call 530-587-0733. A slow drip from a single faucet, one slow drain while the rest of the house drains normally, or a toilet that runs on can usually wait until morning if you can shut the supply to that fixture and the problem is not spreading. When you are unsure, call and describe what you see. We would rather talk you through shutting a valve on the phone than have you wait on something that is getting worse.",
      },
      {
        heading: "Signs your pipe has frozen or burst in Truckee",
        copy: "A faucet that slows to a trickle or stops during a cold snap is the classic sign of ice in the line. Frost or ice on an exposed pipe, a whistling or banging sound when water runs, and a damp smell in a wall cavity all point the same way. If a pipe has already burst, look for water stains spreading on drywall, paint or flooring that bulges, a water meter that keeps turning with every fixture off, and rooms that feel damp for no reason. Any of these is worth a call at 530-587-0733 before a small problem becomes a restoration job.",
      },
      {
        heading: "Safe pipe thawing without open flame",
        copy: "No water at a faucet during a cold snap usually means ice in the line. Do not reach for a torch or a heat gun: rapid heat is what turns a frozen pipe into a split one, and it starts fires in wall cavities. We use controlled heat, work out where the blockage actually sits, and watch for the split that may already be there.",
      },
      {
        heading: "Winterizing a Truckee home for the season",
        copy: "A real shutdown means draining the lines and fixtures, protecting the traps, dealing with the water heater, and clearing the exterior hose bibs. We document what we did so a caretaker, a property manager, or we ourselves can reverse it correctly in spring rather than guessing at what was closed.",
      },
      {
        heading: "Freeze prevention with insulation and monitoring",
        copy: "Houses tend to freeze in the same place every year. Once we know where, better insulation on that run, and sometimes a change to crawl-space ventilation stop the annual repeat. A monitored shutoff on the main is the backstop for a house nobody is watching.",
      },
      {
        heading: "What affects the cost of a burst pipe repair",
        copy: "Most people ask what it will cost before we get there. The honest answer is that it depends on what the water has done: an accessible line in a utility room is a straightforward repair, while a line inside a wall or a tight crawl space takes longer because we open, repair, and close up properly. A single split joint is one thing; a line that has been running for days behind drywall is another. We give you the price before we start the work, in writing, and if anything changes once we are in there we talk it through first.",
      },
    ],
    commonIssues: [
      {
        heading: "A pipe that burst while the house was empty",
        copy: "Water runs until somebody walks in. Fast shutoff and repair is the difference between a plumbing bill and a floor replacement.",
      },
      {
        heading: "A frozen pipe that has not split yet",
        copy: "No flow at the tap in freezing weather. Controlled thawing gets the water back without turning it into a burst.",
      },
      {
        heading: "Damage left behind after the repair",
        copy: "Finishes, insulation and framing need assessing once the pipe is fixed. We coordinate with restoration people when that is what it needs.",
      },
      {
        heading: "Pipes in crawl spaces and exterior walls",
        copy: "The usual casualties. Insulation and protection on the exposed runs are what stop it happening again.",
      },
      {
        heading: "A seasonal home with no winterization plan",
        copy: "Draining the system, protecting fixtures, and adding monitoring before you leave is far cheaper than the alternative.",
      },
    ],
    process: [
      { step: "Call us", copy: "We talk you through shutting off the water while we are on the way." },
      { step: "We contain", copy: "We stop the active leak, find how far the water went, and make the situation safe." },
      { step: "We repair", copy: "The damaged section is repaired or replaced with the right materials, not a temporary fix." },
      { step: "We prevent", copy: "We recommend insulation, pipe protection, or a monitored shutoff so the same run does not go again." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Common freeze problems in mountain homes",
      process: "What we do when a pipe bursts",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "Burst pipe or no water right now",
      reviews: "What homeowners say about our work",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Frozen pipe questions we get asked",
      related: "Related plumbing services",
      map: "Burst pipe response across our service area",
    },
    faqs: [
      {
        question: "What should I do if a pipe freezes?",
        answer:
          "Shut the main if you can. Do not use open flame. Call 530-587-0733. We use controlled methods and repair anything that has already split.",
      },
      {
        question: "How do I know if a plumbing problem can wait until morning?",
        answer:
          "If water is actively leaking, a pipe has burst, or you have no water during a freeze, call right away and shut the main if you can reach it safely. If it is a slow drip, one slow drain, or a running toilet, and you can shut the supply to that fixture, it can usually wait until morning. When you are unsure, call 530-587-0733 and describe what you see. If we miss you, leave a message with the address and what is happening.",
      },
      {
        question: "Do you offer emergency plumbing service?",
        answer:
          "Yes. Burst pipes, active leaks, and gas concerns are what the phone is for. Call 530-587-0733 any time. If we miss you, leave a message.",
      },
      {
        question: "What should I do first if my pipes freeze in Truckee?",
        answer:
          "Open the faucet the frozen line feeds, then warm the pipe gently starting from the faucet end. A hair dryer or warm towels work; never an open flame. If you cannot find the freeze or get water moving, call us before the pipe bursts.",
      },
      {
        question: "Will frozen pipes thaw on their own?",
        answer:
          "Sometimes, but waiting is a gamble. A frozen pipe can hold for hours and then burst as it thaws, when pressure returns to the weakened spot. If a pipe is frozen solid, assume it is damaged until proven otherwise.",
      },
      {
        question: "Do frozen pipes always burst?",
        answer:
          "No. Many freeze and thaw without damage. But you cannot tell from the outside which ones were stressed, and a pipe that survived one freeze is weaker for the next. After any freeze, watch for damp spots and pressure changes.",
      },
      {
        question: "Should I shut off the main water if my pipes are frozen?",
        answer:
          "If the pipe has already burst or you see water where it should not be, yes, shut the main off immediately. If it is just frozen with no leak, leave the main on but open the affected faucet, and call us. We will tell you which applies on the phone.",
      },
      {
        question: "How much does a burst pipe repair cost?",
        answer:
          "It depends on where the pipe failed and how much water damage came with it. An accessible line is a straightforward repair; a line inside a wall or crawl space takes longer. We give you the price in writing before we start, and we talk it through first if anything changes once we are in there.",
      },
      {
        question: "How long does a burst pipe repair take?",
        answer:
          "A simple accessible repair is often finished in one visit. Work inside walls or crawl spaces, or damage that needs restoration afterward, takes longer. When we arrive we will tell you honestly how long to expect, and we do not leave you guessing.",
      },
      {
        question: "How fast can pipes freeze in Truckee?",
        answer:
          "On a night well below zero, an unprotected pipe in a crawl space or exterior wall can freeze in a few hours. Homes that sit empty are the fastest to go because no heat is moving and no water is running. That is why a cold snap forecast matters more than the calendar date.",
      },
      {
        question: "Which Truckee homes freeze most often?",
        answer:
          "Vacation cabins with unheated crawl spaces, older Glenshire and Donner Lake homes with original plumbing in exterior walls, and any house that was closed up for winter without a proper shutdown. We also see freezes in occupied homes during long stretches below zero, usually in the same spot that froze the year before.",
      },
      {
        question: "Should I leave faucets dripping during a cold snap?",
        answer:
          "A slow drip on faucets fed by exposed runs can help during a hard freeze, because moving water resists freezing. It is a stopgap, not a fix. If you are dripping faucets every winter, the real answer is insulation on that run or a change to how the space is heated. And never leave a drip running in a house you are leaving empty.",
      },
      {
        question: "Can you winterize my home before I leave for the season?",
        answer:
          "Yes. We drain the lines and fixtures, protect the traps, shut down the water heater, deal with the exterior hose bibs, and document everything so the spring startup reverses it correctly. Most Tahoe Donner, Northstar, and Kings Beach seasonal owners do this once a year. Call before the first hard freeze, because the schedule fills in October.",
      },
      {
        question: "My cabin sat empty all winter. What should I check before turning the water back on?",
        answer:
          "Walk the house first and look for stains, warped flooring, or musty smells that suggest something let go over winter. Turn the main on slowly and watch the meter: if it moves with every fixture closed, something is leaking. Check under sinks, around the water heater, and in the crawl space access. If anything looks wrong, leave the main off and call us before the house fills.",
      },
      {
        question: "How do I know if a pipe burst inside a wall?",
        answer:
          "You usually find out from the damage, not the pipe. Look for water stains spreading across drywall, paint or flooring that bubbles or bulges, a musty smell in one room, and a water meter that keeps turning when every fixture is off. If any of those show up, shut the main if you can reach it and call 530-587-0733. Finding the split early is the difference between a plumbing repair and a restoration job.",
      },
    ],
    related: ["winterization", "smart-leak-shutoff", "water-heaters", "gas-services", "emergency-plumber", "leak-detection"],
    updated: "2026-10-29",
  },
  {
    slug: "gas-services",
    name: "Gas Services",
    shortName: "Gas",
    title: "Gas Line Installation & Leak Detection | Truckee & Tahoe",
    description:
      "Gas line installation, appliance hookups, leak detection, and safety inspections in Truckee and North Lake Tahoe. Call 530-587-0733.",
    h1: "Gas line installation, leak detection, and safety in Truckee and North Lake Tahoe",
    summary:
      "Gas lines, appliance hookups, leak checks, and permit-aware work for Truckee and North Lake Tahoe homes.",
    bullets: [
      "Leak detection and pressure testing",
      "New runs for ranges, fireplaces, and dryers",
      "Appliance hookups and conversions",
      "Coordination with the gas utility when needed",
    ],
    body: [
      "Gas work in Truckee and North Lake Tahoe is permit and utility work, not a casual hookup. We size the run, install to code, pressure-test, and coordinate with Southwest Gas or the propane provider when a meter or tank change is part of the job.",
      "If you smell sulfur or rotten egg, leave the house and call the gas utility first, then us. We locate and repair leaks. We do not treat a gas smell as a wait-until-Monday item.",
    ],
    sections: [
      {
        heading: "Gas line installation for new appliances",
        copy: "New construction, remodels and appliance additions all need line sized and routed properly. We install gas piping to code for an indoor range, a tankless water heater, a fireplace, or an outdoor living space, and every installation ends with a pressure test and a leak check before the system goes live.",
      },
      {
        heading: "Gas appliance hookups for ranges and dryers",
        copy: "Adding a range, a fireplace insert, a dryer or an outdoor grill means connecting supply to appliance with the right sizing, safe routing and code-compliant fittings. We handle that side and walk you through the inspection when one is required.",
      },
      {
        heading: "Gas leak detection in Truckee and Tahoe",
        copy: "If you smell gas, leave the house and call the utility first. Then call us. We locate leaks with professional detection equipment and make repairs that last rather than tightening a fitting and hoping. Scheduled safety inspections are worth booking before a seasonal home is occupied again for winter.",
      },
      {
        heading: "Shutoff valves and emergency controls",
        copy: "Properly placed shutoffs are the difference between a problem and an emergency. We install and upgrade individual appliance shutoffs and whole-home emergency valves, so you and whoever looks after the house have clear control.",
      },
      {
        heading: "Gas line cost and timeline in Truckee",
        copy: "A simple appliance hookup, where the line is nearby and accessible, is often finished in a single visit. A new run across the house costs more because length, wall and floor access, and trenching all add labor, and most gas work needs a permit with a pressure test and inspection. What moves the number: the length of the run, how we get there, the appliance being fed, and permit and inspection fees. Emergency leak work is priced on what we find, after we find it safely. You approve the scope and the price before we start.",
      },
      {
        heading: "Signs your gas line needs attention",
        copy: "Rotten egg odor is the one everyone knows, and it means leave first and call the utility. Quieter signs deserve attention too: a fireplace or range that will not stay lit, a yellow or lazy burner flame instead of blue, higher than usual gas bills with no change in use, or dead vegetation along an outdoor line route. Older pipework that predates current code is worth a scheduled inspection, especially before a seasonal home is occupied for winter.",
      },
      {
        heading: "Gas permits and inspections in Truckee",
        copy: "Most gas line installations and modifications in Truckee and North Lake Tahoe need a permit through the town or the county building department, followed by a pressure test witnessed at inspection. We pull the permit, schedule the inspection, and do not call the job done until it passes. Propane homes add a coordination step with the tank provider, and meter upsizes go through Southwest Gas. None of this is paperwork you should have to chase, so we handle it as part of the job.",
      },
      {
        heading: "Gas appliance sizing at Truckee altitude",
        copy: "Gas appliances lose burner output as elevation rises, which is why manufacturers publish altitude derating guidance for installations above a certain elevation, and Truckee sits well above that threshold. Sizing a gas line and the appliance it feeds from a sea level chart undersizes the job here. We size the run and the appliance for Truckee elevation and for the coldest weeks of the year, so a tankless unit or a fireplace still gets full gas flow when demand is highest.",
      },
    ],
    commonIssues: [
      {
        heading: "You can smell gas",
        copy: "This is the one that cannot wait. Leave, call the utility, then call us. We find it with proper equipment and repair it safely.",
      },
      {
        heading: "A new appliance needs a line run",
        copy: "A range, fireplace, grill or dryer needs correctly sized and routed pipe, not the nearest convenient connection.",
      },
      {
        heading: "Old pipework that no longer meets code",
        copy: "Older homes often carry gas piping that predates current standards. We inspect, assess, and upgrade what needs it.",
      },
      {
        heading: "Not enough gas pressure for everything",
        copy: "Several appliances on an undersized line starve each other. We check supply capacity and upsize the piping where needed.",
      },
      {
        heading: "Shutting a second home down and starting it back up",
        copy: "Seasonal properties need the gas side closed down properly and restarted with testing, not just a valve turned.",
      },
    ],
    process: [
      { step: "We assess", copy: "We look at the existing system, work out what is needed, and check code compliance." },
      { step: "You get a scope", copy: "A clear scope of work and a price before anything starts." },
      { step: "We install", copy: "Work done to code with proper materials, tested connections, and a clean site." },
      { step: "We pressure test", copy: "Every gas job ends with a pressure test and leak check before it is signed off." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Common gas problems we fix",
      process: "How a gas job runs from start to test",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "Smell gas in your Truckee home",
      reviews: "What homeowners say about gas work",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Gas line questions we get asked",
      related: "Related plumbing services",
      map: "Gas line work across Truckee and the north shore",
    },
    faqs: [
      {
        question: "Do you handle gas line work?",
        answer:
          "Yes. Installation, repair, and inspection for indoor and outdoor appliances, with pressure testing before we close the job.",
      },
      {
        question: "How do I know if I have a gas leak?",
        answer:
          "Rotten-egg odor, hissing, or dead vegetation near an outdoor line are common signs. Leave the area and call the utility. Then call 530-587-0733.",
      },
      {
        question: "Do I need a permit for gas line work in Truckee?",
        answer:
          "Most gas line installations and modifications require a permit through the Town of Truckee or the county building department, plus a pressure test and inspection. We handle the permit and the inspection as part of the job.",
      },
      {
        question: "What should I do if I smell gas in my home?",
        answer:
          "Leave the house immediately and call from outside. Do not flip switches, light anything, or try to find the leak yourself. Call us at 530-587-0733 any time, day or night, or 911 if the smell is strong.",
      },
      {
        question: "How much does gas line installation cost in Truckee?",
        answer:
          "It depends on the length of the run, trenching or wall access, the appliance being fed, and permit and inspection fees. We price the whole job after seeing the house so there are no surprises.",
      },
      {
        question: "How long does a gas line pressure test take?",
        answer:
          "The test itself usually takes under an hour, but it is scheduled as part of a permitted job with an inspection to follow. Every gas job we do ends with a pressure test and leak check before it is signed off.",
      },
      {
        question: "Can you run a gas line to an outdoor fire pit or grill?",
        answer:
          "Yes. Outdoor runs are common here. We size the line for the appliance, route it safely, and handle the permit and pressure test the same as indoor work.",
      },
      {
        question: "Why does altitude matter for a gas appliance?",
        answer:
          "Gas burners put out less heat as elevation rises, so manufacturers publish altitude derating guidance for their appliances. Truckee sits well above the elevation where that guidance starts to apply. We size the gas line and the appliance for Truckee elevation rather than copying a sea level chart, so the unit still gets full gas flow on the coldest weeks of the year.",
      },
      {
        question: "Do you run gas lines for fire pits and outdoor kitchens?",
        answer:
          "Yes. Outdoor living is big here and most of it wants gas: fire pits, patio heaters, grills, and outdoor kitchens. We size the line for everything it will feed, run it to code, and pressure-test before anything gets connected. Plan it before the patio or deck goes in, because trenching afterward costs more.",
      },
      {
        question: "My home runs on propane. Do you work with propane systems?",
        answer:
          "Yes. Much of North Lake Tahoe is on propane rather than natural gas, and the work is the same discipline: proper sizing, code-compliant installation, and testing. If you are adding an appliance to a propane system we verify the tank and regulator can carry the added load.",
      },
      {
        question: "How do I know if my gas line is big enough for a new appliance?",
        answer:
          "It comes down to total demand: every appliance on the line, the length of the run, and the pressure available. A tankless water heater or a standby generator can need more than the existing line delivers. We do the load calculation and tell you plainly whether the current line works or needs upsizing.",
      },
      {
        question: "Should I have the gas lines inspected before buying a Truckee home?",
        answer:
          "It is smart, especially on older homes. We check for corroded fittings, deteriorated flex lines, unpermitted additions, and proper shutoff access. It is a short visit that either gives you peace of mind or gives your agent something real to negotiate with.",
      },
      {
        question: "Can you add a gas stub for a future fireplace or grill?",
        answer:
          "Yes, and doing it during other work is the economical time. We run a properly sized, capped, and tested stub to where the future appliance will go, permitted and documented. When you are ready for the fireplace or grill, the hard part is already done.",
      },
    ],
    related: ["water-heaters", "tankless-water-heaters", "appliance-installation", "frozen-burst-pipes", "emergency-plumber"],
    updated: "2026-10-22",
  },
  {
    slug: "kitchen-bath-plumbing",
    name: "Kitchen & Bath Plumbing",
    shortName: "Kitchen & bath",
    title: "Kitchen & Bathroom Plumbing | Truckee & Tahoe",
    description:
      "Kitchen and bathroom plumbing in Truckee and North Lake Tahoe. Faucets, toilets, showers, disposals, remodel rough-in, and pressure issues. Call 530-587-0733.",
    h1: "Kitchen and bathroom plumbing",
    summary:
      "Fixtures, drains, remodel rough-in, and pressure correction, with finishes protected while we work.",
    bullets: [
      "Faucets, toilets, showers, and disposals",
      "Drain clearing and fixture resets",
      "Remodel rough-in with your contractor",
      "Pressure and supply issues in older homes",
    ],
    body: [
      "Older Tahoe and Truckee houses mix original layouts with later additions. Kitchen and bath work here is often as much about access and protection as it is about the fixture. We install what you bought, or we help you pick something that will survive hard water and seasonal vacancy.",
      "Remodel rough-in is scheduled with your contractor. We relocate supply and drain lines when the plan requires it, test every connection, and leave the room ready for finishes.",
    ],
    sections: [
      {
        heading: "Faucet, sink and toilet work in Truckee homes",
        copy: "From faucets and toilets to shower valves and tub spouts, we install and repair the fixtures people actually use every day. Whether you are upgrading the look or chasing a leak that keeps coming back, we make sure the fit, the function and the finish are all right before we leave.",
      },
      {
        heading: "Garbage disposal replacement",
        copy: "Disposal failures are one of the most common kitchen calls we get. We replace worn units, install new ones, and will tell you which size and feature set actually suits your household rather than upselling the biggest motor on the shelf.",
      },
      {
        heading: "Drain clearing and slow drain repair",
        copy: "A slow drain that keeps coming back is rarely just hair. Recurring clogs usually point to buildup or a pipe problem further down the line. We clear the blockage, then look at the drain line to work out whether that was the fix or only the symptom.",
      },
      {
        heading: "Remodel rough-in for kitchens and baths",
        copy: "Planning a renovation means relocating supply lines, repositioning drains and getting everything ready for the finish phase. We work to your contractor's schedule, test every connection, and leave the room inspectable rather than just closed up.",
      },
      {
        heading: "Low water pressure in Tahoe mountain homes",
        copy: "Inconsistent pressure affects showers, appliances and patience. The cause is usually a partly closed valve, a failing regulator, mineral buildup, or supply lines that were undersized to begin with. We trace it to the actual source rather than guessing, then restore reliable flow.",
      },
    ],
    commonIssues: [
      {
        heading: "Dripping faucets and running toilets",
        copy: "Beyond the wasted water, both usually mean worn internals that only get worse. We fix the cause rather than the symptom.",
      },
      {
        heading: "Slow or repeatedly clogged drains",
        copy: "Common in older mountain homes. We clear it, then check whether something deeper in the line is the real problem.",
      },
      {
        heading: "Pressure that is never quite right",
        copy: "Valves, regulators, fixtures or mineral buildup. We trace it properly instead of swapping parts until it improves.",
      },
      {
        heading: "Leaks under a sink or behind a wall",
        copy: "Hidden water damages cabinetry, flooring and framing. Finding it early is what keeps a repair from becoming a rebuild.",
      },
      {
        heading: "Plumbing that has to move for a remodel",
        copy: "Relocating fixtures and rerouting drains needs planning before demolition, not improvisation after it.",
      },
    ],
    process: [
      { step: "We look", copy: "We inspect the problem or read the remodel plans, then explain what is needed and why." },
      { step: "You decide", copy: "Scope, timeline and cost are clear before we begin." },
      { step: "We protect", copy: "Floors covered, cabinetry protected, and clean work, which matters most in a finished room." },
      { step: "We test", copy: "Every fixture is checked for leaks, pressure and correct operation before we call it done." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Common kitchen and bath problems we fix",
      process: "How a fixture or remodel job runs",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "Leak under a sink right now",
      reviews: "What homeowners say about our work",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Kitchen and bath questions we get asked",
      related: "Related plumbing services",
      map: "Kitchen and bath work across our Tahoe service area",
    },
    faqs: [
      {
        question: "Do you install fixtures I already purchased?",
        answer:
          "Yes. We install owner-supplied faucets, toilets, and trim. We will flag compatibility problems before we open the box if you send photos first.",
      },
      {
        question: "Can you plumb a kitchen or bath remodel?",
        answer:
          "Yes. Rough-in, relocations, and finish connections, coordinated with your builder’s schedule.",
      },
    ],
    related: ["appliance-installation", "water-heaters", "smart-leak-shutoff", "drain-cleaning", "repiping"],
  },
  {
    slug: "appliance-installation",
    name: "Appliance Installation",
    shortName: "Appliances",
    title: "Plumbing Appliance Installation | Truckee & Tahoe",
    description:
      "Appliance installation in Truckee and North Lake Tahoe. Dishwashers, refrigerator water lines, washing machines, and ice makers. Call 530-587-0733.",
    h1: "Plumbing appliance installation",
    summary: "Dishwashers, fridge lines, washers, and ice makers, hooked up cleanly and tested for leaks.",
    bullets: [
      "Dishwasher supply and drain",
      "Refrigerator and ice-maker lines",
      "Washer box and drain work",
      "Leak check after every hookup",
    ],
    body: [
      "A new appliance is only as good as the valves and lines behind it. We replace tired stops, use the right supply lines, and test before we leave. That matters most in vacant second homes where a slow drip sits unnoticed.",
      "If a gas range or dryer is part of the same visit, see gas services. We will not leave a connection untested.",
    ],
    sections: [
      {
        heading: "Dishwasher installation and drain hookup",
        copy: "Proper installation is more than connecting a water line. We connect supply and drain, get the air gap or high loop right, and run a full cycle to check it before we leave. If the existing valves or connections are past it, we say so and replace them rather than reusing them and hoping.",
      },
      {
        heading: "Refrigerator water lines in Tahoe second homes",
        copy: "A reliable line means ice and filtered water without a slow leak behind a unit nobody moves. We install copper or braided stainless with a dedicated shutoff valve, which is a small detail that matters a great deal in a house that sits empty between visits.",
      },
      {
        heading: "Washing machine hookups and drain routing",
        copy: "From the supply valves to the drain standpipe, we set up connections that cope with what a modern high-efficiency machine discharges. Where the laundry sits on an upper floor, the drain routing is the part that deserves the attention.",
      },
      {
        heading: "Ice maker and filtration line setup",
        copy: "We run dedicated lines for standalone ice makers, under-sink filtration and similar specialty connections. Every one gets an inline shutoff so servicing it later does not mean closing the whole house down.",
      },
    ],
    commonIssues: [
      {
        heading: "A dishwasher that leaks after installation",
        copy: "Almost always the supply or drain connection. We make every joint secure, routed correctly, and tested.",
      },
      {
        heading: "Slow ice or a wet patch behind the fridge",
        copy: "Kinked tubing, loose fittings or an undersized line. We fit durable line with a proper shutoff valve.",
      },
      {
        heading: "A washer drain that overflows",
        copy: "Usually the standpipe size or the routing. We set up a drain that handles a full discharge cycle.",
      },
      {
        heading: "An ice maker with no water at all",
        copy: "Normally a missing or badly tapped line. We run a dedicated one with an inline shutoff for future servicing.",
      },
      {
        heading: "Getting the old unit out safely",
        copy: "Disconnecting and capping, gas appliances especially, needs doing properly and to code. We handle removal cleanly.",
      },
    ],
    process: [
      { step: "We check specs", copy: "We confirm the appliance requirements, look at the existing plumbing, and plan the connection." },
      { step: "We prepare", copy: "Supply lines, drain routing and shutoff valves installed or upgraded as needed." },
      { step: "We connect", copy: "The appliance goes in, runs a cycle, and gets checked for leaks." },
      { step: "We clear up", copy: "Old units disconnected safely and the work area left clean." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Common appliance hookup problems we fix",
      process: "How an appliance hookup runs",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "An appliance is leaking right now",
      reviews: "What homeowners say about our work",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Appliance hookup questions we get asked",
      related: "Related plumbing services",
      map: "Appliance installs across Truckee and North Tahoe",
    },
    faqs: [
      {
        question: "Can you hook up a dishwasher I already bought?",
        answer: "Yes. We handle supply, drain, and leak testing, and we will tell you if the opening or valve needs work first.",
      },
    ],
    related: ["kitchen-bath-plumbing", "gas-services", "smart-leak-shutoff"],
  },
  {
    slug: "smart-leak-shutoff",
    name: "Smart Leak Shutoff",
    shortName: "Smart shutoff",
    title: "Smart Leak Detection & Moen Flo | Truckee & Tahoe",
    description:
      "Protect your Tahoe or Truckee home with smart leak detection and automatic water shutoff. Moen Flo installation and monitoring. Call 530-587-0733.",
    h1: "Smart leak detection and automatic shutoff",
    summary:
      "Whole-home monitors that watch flow, pressure, and freeze risk, and can shut the water off when you are away.",
    bullets: [
      "Moen Flo and similar whole-home monitors",
      "Automatic shutoff on leak or freeze risk",
      "App alerts for owners and caretakers",
      "A strong fit for seasonal houses",
    ],
    body: [
      "A vacant mountain home can leak for days before anyone walks in. A monitor on the main line watches flow and temperature and can close the valve. That is why second-home owners and property managers ask for this work.",
      "We install on the main, confirm app access, and walk you through away-mode. It is not a substitute for winterization when a house will sit through a deep freeze with the heat down, but it is the best remote backstop we put on a mountain house.",
    ],
    sections: [
      {
        heading: "Moen Flo installation on your main line",
        copy: "The device fits directly on the main water supply and monitors flow, pressure and temperature continuously. If it sees a leak, unusual usage or freeze risk, it can shut the water off on its own and alert the app. Installation usually takes a few hours, and we handle the plumbing connection, the network setup, the app configuration and the calibration.",
      },
      {
        heading: "Freeze protection for Truckee winters",
        copy: "This is the feature that earns its keep at this elevation. The system watches for the temperature and pressure patterns that precede a freeze and can close the valve before a pipe bursts, whether you are upstairs or several hundred miles away.",
      },
      {
        heading: "Remote monitoring for Tahoe second homes",
        copy: "If the house is a second residence, the app is the visibility you would not otherwise have: real-time usage, alerts when something looks wrong, and a remote shutoff. A property manager or caretaker can be added as a second user so oversight does not depend on one person's phone.",
      },
      {
        heading: "What insurers say about water monitors",
        copy: "A number of carriers now treat monitored shutoff as a genuine risk reduction, and some offer a premium credit for it. We do not quote insurance programs and cannot promise a discount, so ask your carrier directly. The stronger argument is the claim you never have to file.",
      },
    ],
    commonIssues: [
      {
        heading: "A leak nobody is there to notice",
        copy: "A small leak in an empty house runs for weeks. The monitor spots the anomaly and closes the main on its own.",
      },
      {
        heading: "Freeze risk while the house is unoccupied",
        copy: "Temperature and pressure patterns give warning before a pipe bursts, which is warning you can act on remotely.",
      },
      {
        heading: "An insurer asking for water monitoring",
        copy: "Some carriers now recommend or require it on higher-value properties. An installation can satisfy that request.",
      },
      {
        heading: "Managing a house from out of the area",
        copy: "Real-time visibility into the plumbing from anywhere, rather than finding out on your next visit.",
      },
      {
        heading: "A slow leak behind a wall",
        copy: "Subtle flow changes are exactly what a monitor is good at catching, long before there is anything visible.",
      },
    ],
    process: [
      { step: "We assess", copy: "We look at the plumbing layout and recommend the right system and the right place to put it." },
      { step: "We install", copy: "The monitor goes on the main line with a dedicated shutoff, then connects to your network." },
      { step: "We configure", copy: "App set up, alerts configured, and the system calibrated to how the house normally uses water." },
      { step: "We walk you through", copy: "You leave knowing how to read an alert, use the app, and shut the water off from anywhere." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Problems a smart shutoff catches early",
      process: "How a Moen Flo install runs",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "Water running in an empty house",
      reviews: "What homeowners say about our work",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Smart shutoff questions we get asked",
      related: "Related plumbing services",
      map: "Smart shutoff installs across our service area",
    },
    faqs: [
      {
        question: "What is a smart leak shutoff system?",
        answer:
          "A device on the main water line that monitors flow, pressure, and temperature. If it sees a leak, odd usage, or freeze risk, it can shut the water and alert your phone.",
      },
      {
        question: "Is it worth it for a seasonal home?",
        answer:
          "That is where it earns its keep. A leak in an empty house is the expensive kind. Pair it with heat and winterization when you will be gone through winter.",
      },
      {
        question: "What is the best smart leak monitoring for a mountain home?",
        answer:
          "A whole-home monitor on the main water line that tracks flow, pressure, and temperature, and shuts the water off automatically. For mountain homes the freeze detection matters as much as the leak detection.",
      },
      {
        question: "Can it tell normal use from a leak?",
        answer:
          "Yes. It learns your household patterns and flags what does not fit, like continuous flow at 2 a.m. or pressure drops that suggest a burst pipe. You get the alert on your phone.",
      },
      {
        question: "Does it work during a power outage?",
        answer:
          "It needs power and internet to alert you and to shut off remotely. That is why it pairs with, not replaces, winterization for homes that sit empty through storms.",
      },
      {
        question: "Do I still need winterization with a smart shutoff?",
        answer:
          "Yes. The monitor catches problems fast, but draining and winterizing removes the water that would do the damage. The two together are the strongest protection for a second home.",
      },
    ],
    related: ["frozen-burst-pipes", "water-heaters", "kitchen-bath-plumbing", "leak-detection", "winterization"],
  },
  {
    slug: "repiping",
    name: "Whole-Home Repiping",
    shortName: "Repiping",
    title: "Whole-Home Repiping & Pipe Replacement | Truckee & Tahoe",
    description:
      "Whole-home repiping in Truckee and North Lake Tahoe. Replace aging galvanized and polybutylene supply lines with PEX or copper. Call 530-587-0733.",
    h1: "Whole-home repiping in Truckee and North Lake Tahoe",
    summary:
      "Replace failing supply lines throughout the house with PEX or copper, permitted and inspected, with patch and paint coordination.",
    bullets: [
      "Full and partial repipes for older Tahoe homes",
      "PEX or copper, sized and routed to code",
      "Galvanized and polybutylene replacement",
      "Permits, inspections, and drywall patching coordinated",
    ],
    body: [
      "Many Truckee and North Lake Tahoe homes still carry their original supply lines, and mountain conditions are hard on old pipe. Galvanized steel corrodes from the inside, polybutylene gets brittle with age, and freeze cycles find every weak joint. When leaks stop being isolated events and start being a pattern, patching individual spots is paying twice.",
      "A repipe replaces the supply system, not just the latest leak. We map the house, choose PEX or copper for each run, and replace the lines with minimal disruption. You get a clear scope and price before anything is opened up, and the job is permitted and inspected like any other plumbing work we do.",
      "Most repipes here are driven by age and water quality rather than a single dramatic failure. If your home has galvanized pipe, discolored water, or pressure that keeps dropping, it is worth an assessment before the next leak picks the timing for you.",
    ],
    sections: [
      {
        heading: "When a Tahoe home needs repiping",
        copy: "The pattern is familiar: a pinhole leak gets repaired, then another appears six months later somewhere else. Galvanized pipe narrows from the inside until pressure drops and rust colors the water. Polybutylene, common in homes built from the late seventies through the mid nineties, becomes brittle and fails at fittings. If your home has either, or if you are on your third spot repair, a repipe stops the cycle instead of feeding it.",
      },
      {
        heading: "PEX or copper for mountain homes",
        copy: "Both are code compliant and both last decades when installed right. PEX flexes through freeze cycles, resists scale, and routes through existing walls with fewer openings. Copper is rigid, familiar to every inspector, and handles UV exposed runs where PEX cannot go. We recommend per run rather than per religion, and we tell you why for your house.",
      },
      {
        heading: "Repipe cost and timeline in Truckee",
        copy: "What moves the number: the size of the house, the number of fixtures, how accessible the runs are, and the material you choose. A small cabin with open crawlspace access is a different job than a three story home with finished walls throughout. Most whole-home repipes take several days of active work, plus patch and paint after. You get the full scope and price before we start, after we have walked the house.",
      },
      {
        heading: "What a repipe week looks like",
        copy: "We start with water off and a clear plan, room by room. Lines are replaced in sections so the disruption stays contained, and we keep at least partial water service whenever the layout allows it. Openings are cut cleanly and kept as small as the routing allows. At the end the system is pressure tested, the water is back on, and patch work is scheduled so the walls close back up behind us.",
      },
    ],
    commonIssues: [
      {
        heading: "Pinhole leaks that keep coming back",
        copy: "One repair holds and the next weak spot lets go. Corrosion is systemic, so the fix has to be systemic too.",
      },
      {
        heading: "Rust colored or metallic tasting water",
        copy: "Galvanized pipe corroding from the inside. It only gets worse, and it stains fixtures along the way.",
      },
      {
        heading: "Water pressure that keeps dropping",
        copy: "Internal scaling narrows old pipe year by year. If cleaning the aerators no longer helps, the pipe itself is the problem.",
      },
      {
        heading: "Polybutylene supply lines",
        copy: "Brittle with age and prone to fitting failures. Replacement is a matter of when, and planned beats emergency.",
      },
      {
        heading: "A remodel that exposes old pipe",
        copy: "Open walls are the cheapest time to replace aging lines. We coordinate with your remodel schedule.",
      },
    ],
    process: [
      { step: "We walk the house", copy: "We map the existing lines, check access, and confirm whether a full or partial repipe is honest." },
      { step: "You get a scope", copy: "A clear plan, material choice, timeline, and price before anything is opened." },
      { step: "We replace", copy: "New lines run cleanly, section by section, with the disruption kept contained." },
      { step: "We test and close", copy: "Pressure test, inspection, water back on, and patch work scheduled." },
    ],
    whyUs: WHY_BRIMER,
    whyUsNumbered: true,
    headings: {
      commonIssues: "Pipe problems a repipe solves for good",
      process: "How a repipe runs start to finish",
      whyUs: "Why Truckee homeowners call Brimer Plumbing",
      emergency: "A leak that cannot wait",
      reviews: "What homeowners say about repipe work",
      towns: "Towns we cover around Lake Tahoe",
      faqs: "Repiping questions we get asked",
      related: "Related plumbing services",
      map: "Repipes across Truckee and North Tahoe",
    },
    faqs: [
      {
        question: "How do I know if my house needs repiping?",
        answer:
          "Recurring pinhole leaks, rust colored water, steadily dropping pressure, or galvanized or polybutylene pipe are the signs. An assessment confirms whether a full repipe or a partial replacement is the honest answer.",
      },
      {
        question: "How long does a whole-home repipe take?",
        answer:
          "Most take several days of active plumbing work, depending on house size and access, plus patch and paint afterward. We lay out the timeline in the scope before starting.",
      },
      {
        question: "Will you have to tear open all my walls?",
        answer:
          "Openings are cut only where the routing needs them, kept as small as possible, and patched afterward. PEX in particular routes through existing cavities with fewer openings than rigid pipe.",
      },
      {
        question: "Is PEX or copper better for Tahoe?",
        answer:
          "Both work here. PEX handles freeze cycles and routes easily; copper is rigid and time tested. We recommend per run based on your house, not a one size rule.",
      },
      {
        question: "Do repipes need permits in Truckee?",
        answer:
          "Yes. Repiping is permitted work through the Town of Truckee or the county building department, with inspection at the end. We handle the permit as part of the job.",
      },
      {
        question: "How much does repiping cost in Truckee?",
        answer:
          "It depends on house size, fixture count, access, and material. We price it after walking the house, so the number reflects your home rather than a guess.",
      },
    ],
    related: ["leak-detection", "frozen-burst-pipes", "kitchen-bath-plumbing"],
  },
  {
    slug: "home-plumbing-inspection",
    name: "Home Plumbing Inspection",
    shortName: "Plumbing Inspection",
    title: "Home Plumbing Inspection for Buyers | Truckee & Tahoe",
    description:
      "Home plumbing inspections for new owners and buyers in Truckee and North Lake Tahoe. A licensed plumber walks the house room by room. Call 530-587-0733.",
    h1: "Home plumbing inspections in Truckee and North Lake Tahoe",
    summary:
      "A licensed plumber walks the home room by room and gives you a clear report: what to address, what to plan for, and what is in good shape.",
    bullets: [
      "For new owners and buyers in escrow",
      "Room by room, fixture by fixture",
      "Gas connections, water heater, hose bibs and valves",
      "A written report your agent can use",
    ],
    body: [
      "If you just bought a home in Truckee or around North Lake Tahoe, a plumbing inspection is the best first visit you can book. Mountain homes see freeze cycles, long empty stretches and hard water, and the small parts that fail first are easy to miss on a walkthrough. We look at them closely so you know where the house stands before winter decides for you.",
      "A general home inspection covers the whole house at a high level. Ours is done by licensed plumbers and goes deeper on the plumbing: the shutoff valves under every sink and toilet, supply lines, faucets and drains, tub and shower valves, exterior hose bibs, gas connections at the appliances, and the water heater.",
      "You get a written report organized by room. Each item is marked Address, Plan or Good, with the recommendation first, so the report reads as a plan for the home rather than a list of problems. If anything needs work, a written estimate follows separately, and there is no pressure on any of it.",
    ],
    sections: [
      {
        heading: "Plumbing inspection after you buy a Truckee home",
        copy: "The first months in a new home are the right time to learn its plumbing. Sellers fix what is visible, and a general inspection notes what it can see in a few hours across the whole house. A plumber looking only at the plumbing finds the plastic shutoff valve that will crack in a hard freeze, the hose bib that is not frost free, and the gas connector that is longer than code. Knowing about them now means you handle them on your schedule.",
      },
      {
        heading: "What a home plumbing inspection covers",
        copy: "We walk the home room by room. In kitchens and bathrooms we check the hot and cold shutoff valves, supply lines, faucets, drains and traps, toilets, and tub and shower valves and diverters. Outside we check every hose bib. On the gas side we look at the connectors and drip legs at each appliance. We look over the water heater and its connections. Items we check that are in good shape go on the report too, so you can see what was covered.",
      },
      {
        heading: "Plumbing inspections for buyers in escrow",
        copy: "If you are still in escrow, a plumbing inspection gives you specifics before you close. If the general inspection flagged plumbing items, we verify each one in person and tell you what actually needs doing, what can wait, and what was overstated. The report describes the property in neutral terms, so it can be shared with your agent and the other side without becoming a negotiation document.",
      },
      {
        heading: "Plumbing inspections for Tahoe real estate agents",
        copy: "Agents refer us when a buyer wants a closer look at the plumbing, or when an inspection report raised questions. We coordinate access with you, keep the findings factual and calm, and get the report to your client in plain language. Call 530-587-0733 to set one up for a listing or a buyer.",
      },
      {
        heading: "What you get after the inspection",
        copy: "A short written report organized by location, with photos of the items that matter. Every finding leads with the recommendation, then the reason. Address means it needs attention now, Plan means it works today but is worth scheduling, and Good means we checked it and it is fine. If you want any of it done, we send a written estimate. You decide what happens next and when.",
      },
    ],
    commonIssues: [
      {
        heading: "Plastic shutoff valves under sinks",
        copy: "Common in older fixtures. Plastic becomes brittle over years of freeze cycles, so we recommend brass quarter turn valves.",
      },
      {
        heading: "Shutoff valves that weep or no longer turn",
        copy: "Older brass valves stiffen over time. A valve that drips when closed, or will not close, is worth replacing before you need it.",
      },
      {
        heading: "Hose bibs that are not frost free",
        copy: "A standard hose bib holds water in the wall. At this elevation, a frost free bib of the right length is the better choice.",
      },
      {
        heading: "Gas connectors longer than code",
        copy: "Flexible gas connectors should be short, with hard pipe run close to the appliance. Long ones are a common finding.",
      },
      {
        heading: "Drip legs that are too short",
        copy: "The drip leg catches debris and moisture before it reaches a gas appliance. Short ones are easy to bring up to standard.",
      },
    ],
    process: [
      { step: "You or your agent call", copy: "Call 530-587-0733 and we set a time and arrange access, whether you live there yet or not." },
      { step: "We walk the home", copy: "Room by room, fixture by fixture, inside and out, including gas connections and the water heater." },
      { step: "You get the report", copy: "Organized by room, recommendation first, each item marked Address, Plan or Good." },
      { step: "You decide what is next", copy: "Any work is quoted separately in writing, on your schedule, with no pressure." },
    ],
    whyUs: WHY_BRIMER,
    headings: {
      commonIssues: "What we find most often in Tahoe homes",
      process: "How a home plumbing inspection works",
      whyUs: "Why Truckee buyers call Brimer Plumbing",
      emergency: "Found a leak after closing",
      reviews: "What homeowners say about our work",
      towns: "Inspections across Truckee and North Tahoe",
      faqs: "Home plumbing inspection questions",
      related: "Plumbing services new owners ask about",
      map: "Where we inspect homes around Lake Tahoe",
    },
    faqs: [
      {
        question: "Who should get a home plumbing inspection?",
        answer:
          "Anyone who just bought a home in Truckee or North Lake Tahoe, and buyers in escrow who want more detail than a general inspection gives. It is especially worth it for a second home that will sit empty through part of the winter.",
      },
      {
        question: "How is this different from a general home inspection?",
        answer:
          "A general inspector covers the whole house at a high level. We are licensed plumbers looking only at the plumbing and gas connections, fixture by fixture, including the valves and fittings that tend to fail in freeze cycles.",
      },
      {
        question: "Can my real estate agent set up the inspection?",
        answer:
          "Yes. Agents often call us directly. We coordinate access with them, and the report describes the property in neutral terms so it can be shared.",
      },
      {
        question: "Can you check plumbing items a home inspector flagged?",
        answer:
          "Yes. We verify each flagged item in person and tell you what actually needs doing, what can wait, and what was overstated, in plain language your agent can use.",
      },
      {
        question: "Do you fix things during the inspection?",
        answer:
          "The inspection comes first and the report is yours to keep. If anything needs work, we send a written estimate separately. There is no pressure to book it with us.",
      },
      {
        question: "How much does a plumbing inspection cost?",
        answer:
          "It is a fixed price, and we tell you what it is when you call to book. Any repair work is quoted separately in writing before anything starts.",
      },
    ],
    related: ["water-heaters", "gas-services", "winterization", "smart-leak-shutoff"],
    updated: "2026-12-09",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((item) => item.slug === slug);
}

export function servicePath(slug: string): string {
  return `/services/${slug}/`;
}
