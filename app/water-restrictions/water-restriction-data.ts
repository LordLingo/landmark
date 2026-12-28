export type WaterRestrictionCity = {
  slug: string;
  city: string;
  status: string;
  statusTone: "standard" | "watch";
  intro: string;
  scheduleLabel: string;
  scheduleDetail: string;
  timeRule: string;
  newLandscapeRule: string;
  rules: string[];
  schedule: Array<{
    label: string;
    value: string;
  }>;
  landscapeAdvice: string[];
  officialUrl: string;
  officialLabel: string;
  serviceUrl: string;
};

export const lastVerified = "November 16, 2026";

const friscoWarmSeasonTimeRule =
  "No automatic irrigation from 10 a.m. to 6 p.m., April 1–October 31.";

const baseWaterRestrictionCities: WaterRestrictionCity[] = [
  {
    slug: "celina-tx",
    city: "Celina",
    status: "Stage 2 · One day per week",
    statusTone: "watch",
    intro:
      "Celina is under Stage 2 water conservation measures. Automatic irrigation and hose-end sprinklers are limited to one designated day per week.",
    scheduleLabel: "One designated day weekly",
    scheduleDetail:
      "Use Celina’s current city schedule to confirm the watering day assigned to your address.",
    timeRule: "No irrigation from 10 a.m. to 6 p.m.",
    newLandscapeRule:
      "Establishing new sod or plants in existing landscapes is prohibited during Stage 2. Certain new developments may qualify for a one-time variance.",
    rules: [
      "Automatic systems and hose-end sprinklers are limited to one designated day per week.",
      "Hand-held hoses, drip irrigation and soaker hoses may be used for up to two hours per day for landscaped areas or foundations.",
      "Runoff and water waste are prohibited.",
    ],
    schedule: [
      {
        label: "Current stage",
        value: "Stage 2, effective July 2, 2026",
      },
      {
        label: "Sprinklers",
        value: "One designated day per week",
      },
      {
        label: "Restricted hours",
        value: "10 a.m.–6 p.m.",
      },
    ],
    landscapeAdvice: [
      "Prioritize established trees and valuable shrubs with targeted drip or soaker-hose watering within the city’s limits.",
      "Pause plans for new sod or planting until Celina changes stages or confirms that your project qualifies for a variance.",
      "Inspect every irrigation zone for runoff, broken heads and overspray before using your weekly sprinkler day.",
    ],
    officialUrl: "https://www.celina-tx.gov/1304/Water-Conservation",
    officialLabel: "City of Celina Water Conservation",
    serviceUrl: "/celina-tx",
  },
  {
    slug: "mckinney-tx",
    city: "McKinney",
    status: "Designated days · Water only as needed",
    statusTone: "standard",
    intro:
      "McKinney allows landscape watering on a property’s normal trash day and three days later, when a second watering is necessary.",
    scheduleLabel: "Trash day + three days later",
    scheduleDetail:
      "Your regular trash day is the primary watering day. The second day is available only when the landscape needs it.",
    timeRule: "No irrigation from 10 a.m. to 6 p.m., April 1–October 31.",
    newLandscapeRule:
      "Newly planted landscapes may receive a 30-day exemption with city approval. Overseeding does not qualify.",
    rules: [
      "Water on your designated day and three days later only when needed.",
      "A working rain/freeze sensor is required on irrigation systems.",
      "Irrigation runoff, overspray and other water waste are prohibited.",
    ],
    schedule: [
      { label: "Monday trash day", value: "Monday + Thursday" },
      { label: "Tuesday trash day", value: "Tuesday + Friday" },
      { label: "Wednesday trash day", value: "Wednesday + Saturday" },
      { label: "Thursday trash day", value: "Thursday + Sunday" },
      { label: "Friday trash day", value: "Friday + Monday" },
    ],
    landscapeAdvice: [
      "Treat the second watering day as an option, not an automatic requirement; skip it after meaningful rain.",
      "Use short cycle-and-soak runs so McKinney’s clay soil can absorb water without sending it toward the street.",
      "Apply for the city’s approval before relying on a new-landscape exemption.",
    ],
    officialUrl: "https://www.mckinneytexas.org/511/Outdoor-Water-Use",
    officialLabel: "City of McKinney Outdoor Water Use",
    serviceUrl: "/mckinney-tx",
  },
  {
    slug: "frisco-tx",
    city: "Frisco",
    status: "Fall schedule · One regular watering day",
    statusTone: "standard",
    intro:
      "Frisco’s fall schedule allows spray or rotor irrigation once per week on the property’s regular trash day from September 1 through October 31.",
    scheduleLabel: "Once weekly on regular trash day",
    scheduleDetail:
      "Fall irrigation is limited to the property’s regular trash day. Frisco’s detailed schedule says second watering days are not available during fall.",
    timeRule: friscoWarmSeasonTimeRule,
    newLandscapeRule:
      "Temporary exemptions may allow daily watering for up to 30 days for new construction or severe erosion control. Apply before work begins; approval is not guaranteed. The 10 a.m.–6 p.m. restriction on automatic irrigation still applies April 1–October 31, even with an approved exemption. Hand watering may establish new plants without an exemption.",
    rules: [
      "Fall spray and rotor irrigation is limited to the property’s regular trash day.",
      "Watering more than once per week is not allowed during the fall schedule.",
      "Hand-held hoses, soaker hoses, drip irrigation and bubblers may be used when needed.",
    ],
    schedule: [
      { label: "Monday trash day", value: "Monday" },
      { label: "Tuesday trash day", value: "Tuesday" },
      { label: "Wednesday trash day", value: "Wednesday" },
      { label: "Thursday trash day", value: "Thursday" },
      { label: "Friday trash day", value: "Friday" },
    ],
    landscapeAdvice: [
      "Adjust sprinkler run times for rainfall and cooler temperatures, and turn the system off when rain is in the forecast.",
      "Keep new beds on drip where practical so water reaches roots without wetting pavement or losing as much to evaporation.",
      "Request any qualifying new-construction or erosion-control exemption before work begins, then return the controller to the normal schedule when it ends.",
    ],
    officialUrl: "https://www.friscotexas.gov/2001/Watering-Schedule",
    officialLabel: "City of Frisco Watering Schedule",
    serviceUrl: "/frisco-tx",
  },
  {
    slug: "prosper-tx",
    city: "Prosper",
    status: "April–October schedule · Two zone days",
    statusTone: "standard",
    intro:
      "Prosper uses three geographic watering zones. From April 1 through October 31, each zone has two available watering days per week, if needed.",
    scheduleLabel: "Two days by geographic zone",
    scheduleDetail:
      "Confirm your zone on Prosper’s official watering map before programming the controller.",
    timeRule: "No irrigation from 10 a.m. to 6 p.m.",
    newLandscapeRule:
      "New sod or landscaping may qualify for a watering variance for up to 30 days from installation.",
    rules: [
      "Zone I waters Monday and Thursday.",
      "Zone II waters Tuesday and Friday.",
      "Zone III waters Wednesday and Saturday.",
    ],
    schedule: [
      { label: "Zone I", value: "Monday + Thursday" },
      { label: "Zone II", value: "Tuesday + Friday" },
      { label: "Zone III", value: "Wednesday + Saturday" },
      {
        label: "November 1–March 31",
        value: "One assigned day weekly, if needed",
      },
    ],
    landscapeAdvice: [
      "Confirm the property’s zone before changing the controller; zone boundaries matter more than street number.",
      "Request a variance when installing qualifying sod or landscaping, then return the controller to the normal schedule when it ends.",
      "Use Prosper’s two available days only when the soil and plants need water.",
    ],
    officialUrl: "https://www.prospertx.gov/295/Water-Conservation",
    officialLabel: "Town of Prosper Water Conservation",
    serviceUrl: "/prosper-tx",
  },
  {
    slug: "the-colony-tx",
    city: "The Colony",
    status: "Phase 1 · Conservation encouraged",
    statusTone: "standard",
    intro:
      "The Colony’s published drought guide currently identifies Phase 1 and encourages residents to follow its twice-weekly odd/even-address schedule.",
    scheduleLabel: "Odd/even address schedule",
    scheduleDetail:
      "Phase 1 encourages the same twice-weekly schedule used in Phases 2 and 3. Restrictions become more stringent in later phases.",
    timeRule:
      "Phase 1 discourages watering from 10 a.m. to 6 p.m.; later phases prohibit it.",
    newLandscapeRule:
      "The city’s drought chart does not provide a simple blanket new-landscape rule. Confirm project-specific needs with the city before installation.",
    rules: [
      "Even-numbered addresses: Sunday and Thursday.",
      "Odd-numbered addresses: Saturday and Wednesday.",
      "No scheduled watering Monday, Tuesday or Friday.",
    ],
    schedule: [
      { label: "Even addresses", value: "Sunday + Thursday" },
      { label: "Odd addresses", value: "Saturday + Wednesday" },
      { label: "No scheduled watering", value: "Monday, Tuesday or Friday" },
      {
        label: "Austin Ranch",
        value: "Follow the City of Plano drought plan",
      },
    ],
    landscapeAdvice: [
      "Follow the odd/even schedule now so the controller is already prepared if a mandatory phase is activated.",
      "Austin Ranch residents should use Plano’s current drought plan rather than The Colony’s schedule.",
      "Check the current phase before major planting or irrigation work because later phases can sharply limit outdoor water use.",
    ],
    officialUrl:
      "https://www.thecolonytx.gov/DocumentCenter/View/11641/Drought-Contingencies-Chart",
    officialLabel: "City of The Colony Drought Contingency Guide",
    serviceUrl: "/the-colony-tx",
  },
];

type MonthDay = {
  month: number;
  day: number;
};

function getCentralMonthDay(date: Date): MonthDay {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);

  return {
    month: Number(parts.find((part) => part.type === "month")?.value),
    day: Number(parts.find((part) => part.type === "day")?.value),
  };
}

function getFriscoSeasonalData(
  date: Date,
): Partial<WaterRestrictionCity> {
  const { month } = getCentralMonthDay(date);

  if (month >= 11 || month <= 3) {
    return {
      status: "Winter schedule · No lawn sprinkler watering",
      intro:
        "Frisco’s winter schedule prohibits automatic sprinkler watering of lawn grass from November 1 through March 31.",
      scheduleLabel: "Automatic lawn sprinklers off",
      scheduleDetail:
        "Automatic sprinkler watering of lawn grass is not allowed during winter. Hand watering and targeted irrigation for trees and plants remain available when needed.",
      timeRule:
        "Automatic lawn sprinkler watering is prohibited November 1–March 31.",
      rules: [
        "Automatic sprinkler watering of regular lawn grass is not allowed during winter.",
        "Hand watering with a hose and shut-off nozzle is allowed for up to two hours per day when needed.",
        "Drip irrigation, micro-irrigation and bubblers may be used for trees and plants when needed.",
      ],
      schedule: [
        {
          label: "November 1–March 31",
          value: "No automatic watering of lawn grass",
        },
        {
          label: "Hand watering",
          value: "Up to 2 hours daily, when needed",
        },
        {
          label: "Drip, micro-irrigation or bubblers",
          value: "Trees and plants, when needed",
        },
      ],
      landscapeAdvice: [
        "Turn off lawn-sprinkler programs for winter and use targeted watering only for trees or plants that actually need it.",
        "Do not water during rain, when temperatures are below 40°F, or when water runs into streets or drains.",
        "Request any qualifying new-landscaping or erosion-control exemption before work begins.",
      ],
    };
  }

  if (month >= 4 && month <= 5) {
    return {
      status: "Spring schedule · One regular watering day",
      intro:
        "Frisco’s spring schedule allows lawn irrigation once per week on the property’s regular trash day from April 1 through May 31.",
      scheduleLabel: "Once weekly on regular trash day",
      scheduleDetail:
        "Spring irrigation is limited to the property’s regular trash day. Second watering days are not available during spring.",
      timeRule: friscoWarmSeasonTimeRule,
      rules: [
        "Spring lawn irrigation is limited to the property’s regular trash day.",
        "Watering more than once per week is not allowed during the spring schedule.",
        "Hand watering, drip irrigation, micro-irrigation and bubblers may be used for trees and plants when needed.",
      ],
      landscapeAdvice: [
        "Adjust sprinkler run times for rainfall and cooler temperatures, and turn the system off when rain is in the forecast.",
        "Keep new beds on drip where practical so water reaches roots without wetting pavement or losing as much to evaporation.",
        "Request any qualifying new-landscaping or erosion-control exemption before work begins.",
      ],
    };
  }

  if (month >= 6 && month <= 8) {
    return {
      status: "Summer schedule · Up to two watering days",
      intro:
        "Frisco’s summer schedule uses the property’s regular trash day, with an optional second day only when needed to split the same weekly watering time.",
      scheduleLabel: "Trash day + optional second day",
      scheduleDetail:
        "The second summer day does not increase the total amount of water allowed; it only splits the weekly watering time.",
      timeRule: friscoWarmSeasonTimeRule,
      rules: [
        "Water once per week on the property’s regular trash day.",
        "Use the assigned second day only when needed to split the same weekly watering time.",
        "The second day does not increase the total amount of water allowed.",
      ],
      schedule: [
        { label: "Monday trash day", value: "Monday + Thursday" },
        { label: "Tuesday trash day", value: "Tuesday + Friday" },
        { label: "Wednesday trash day", value: "Wednesday + Saturday" },
        { label: "Thursday trash day", value: "Thursday + Sunday" },
        { label: "Friday trash day", value: "Friday + Tuesday" },
      ],
      landscapeAdvice: [
        "Use the optional second day only to prevent runoff by splitting the same weekly watering time.",
        "Repair leaks, overspray and broken heads before increasing irrigation runtime.",
        "Request any qualifying new-landscaping or erosion-control exemption before work begins.",
      ],
    };
  }

  return {};
}

function getProsperSeasonalData(
  date: Date,
): Partial<WaterRestrictionCity> {
  const { month } = getCentralMonthDay(date);

  if (month >= 11 || month <= 3) {
    return {
      status: "Winter schedule · One zone day weekly",
      intro:
        "Prosper uses three geographic watering zones. From November 1 through March 31, each zone has one available watering day per week, if needed.",
      scheduleLabel: "One day by geographic zone",
      scheduleDetail:
        "Confirm the property’s zone on Prosper’s official watering map, then water only on its winter day when the landscape needs it.",
      rules: [
        "Zone I waters Monday, if needed.",
        "Zone II waters Wednesday, if needed.",
        "Zone III waters Friday, if needed.",
      ],
      schedule: [
        { label: "Zone I", value: "Monday" },
        { label: "Zone II", value: "Wednesday" },
        { label: "Zone III", value: "Friday" },
        {
          label: "April 1–October 31",
          value: "Two assigned days weekly, if needed",
        },
      ],
      landscapeAdvice: [
        "Confirm the property’s zone before changing the controller; zone boundaries matter more than street number.",
        "Request a variance when installing qualifying sod or landscaping, then return the controller to the normal schedule when it ends.",
        "Use Prosper’s single available winter day only when the soil and plants need water.",
      ],
    };
  }

  return {};
}

export const waterRestrictionCitySlugs = baseWaterRestrictionCities.map(
  (city) => city.slug,
);

export function getWaterRestrictionCities(date = new Date()) {
  return baseWaterRestrictionCities.map((city) => {
    if (city.slug === "frisco-tx") {
      return { ...city, ...getFriscoSeasonalData(date) };
    }

    if (city.slug === "prosper-tx") {
      return { ...city, ...getProsperSeasonalData(date) };
    }

    return city;
  });
}

export function getWaterRestrictionCity(slug: string, date = new Date()) {
  return getWaterRestrictionCities(date).find((city) => city.slug === slug);
}
