/**
 * visualResources.js – Canonical visual resource library.
 *
 * One record per unique resource. Records may belong to multiple
 * categories (see `categories`), carry editorial `tags`, relate to
 * professional appointments / flagship projects / media appearances
 * through stable IDs, and preserve `verificationStatus`
 * (verified | probable | needs_confirmation).
 *
 * Fields:
 *   id               stable unique identifier
 *   title            display title
 *   category         primary human-readable label (display only)
 *   categories       array of GALLERY_CATEGORIES ids (filtering)
 *   caption          editorial caption ([bracketed notes] render in red)
 *   alt              image alt text
 *   src              local path or remote thumbnail URL (may be omitted)
 *   resourceType     photograph | video | media_screenshot | document
 *   mediaType        legacy alias kept for video records ("video")
 *   tags             keyword tags for search
 *   date             display date string
 *   location         display location string
 *   featured         editorial highlight flag
 *   sourceUrl        original/external source URL
 *   sourceType       youtube | publisher | official | self
 *   relatedProject   FLAGSHIP_PROJECTS id
 *   relatedMedia     MEDIA_APPEARANCES id
 *   relatedAppointment CURRENT_/PREVIOUS_APPOINTMENTS id
 *   verificationStatus verified | probable | needs_confirmation
 */

export const GALLERY_CATEGORIES = [
  { id: "broadcast", label: "Broadcast Media & Interviews" },
  { id: "forums", label: "Conferences, Forums & Speaking" },
  { id: "data-policy", label: "Agricultural Data & Policy" },
  { id: "value-chains", label: "Agricultural Value Chains" },
  { id: "tomato", label: "Tomato Value Chain & Post-Harvest" },
  { id: "rpc", label: "Returnable Plastic Crates & GHP" },
  { id: "horticulture", label: "Horticulture & Controlled Environment" },
  { id: "smallholder", label: "Smallholder Farmers & Enterprise Development" },
  { id: "fieldwork", label: "Fieldwork & Project Implementation" },
  { id: "awards", label: "Awards & Professional Recognition" },
  { id: "education", label: "Education & Professional Development" },
  { id: "portraits", label: "Executive Portraits & Profile" },
];

// Legacy ?section= values from earlier taxonomy -> canonical category id.
// Used only for inbound URL compatibility; new links use category ids.
export const LEGACY_SECTION_MAP = {
  projects: "fieldwork",
  postharvest: "rpc",
  livestock: "value-chains",
  greenport: "horticulture",
  nadih: "forums",
  media: "broadcast",
  awards: "awards",
  publications: "data-policy",
  fieldwork: "fieldwork",
  tomato: "tomato",
};

export const VISUAL_RESOURCES = [
  {
    id: "gal-nadih",
    featured: true,
    src: "/images/hero-nadih-forum.jpg",
    alt: "Agribusiness Data and Investment executive dialogue at Lagos Business School",
    title: "Agricultural Data & Investment Dialogue",
    category: "NADIH · Lagos Business School",
    categories: ["forums", "data-policy"],
    caption:
      "Cross-sector leadership convening government policymakers, academia, development agencies, and investors around collaborative agricultural intelligence infrastructure.",
    tags: ["forum", "data", "leadership", "institutional"],
    date: "2026",
    location: "Lagos, Nigeria",
    resourceType: "photograph",
    verificationStatus: "verified",
    sourceUrl:
      "https://www.lbs.edu.ng/building-agricultural-intelligence-for-better-investment-and-food-systems-outcomes/",
    sourceType: "official",
    relatedProject: "proj-nadih",

  },
  {
    id: "gal-tomato-rpc",
    featured: true,
    src: "/images/project-tomato-crates.jpg",
    alt: "Fresh Nigerian tomatoes sorted in clean vented green Returnable Plastic Crates",
    title: "Returnable Plastic Crates (RPC) Post-Harvest Reform",
    category: "Post-Harvest Logistics · GEMS4",
    categories: ["tomato", "rpc"],
    caption:
      "Introducing vented Returnable Plastic Crates and Good Handling Practices (GHP) to eliminate severe transit damage and connect Nigerian traders to formal retail off-takers.",
    tags: ["project", "post-harvest", "logistics", "tomato"],
    date: "2016",
    location: "Lagos & Northern Production Corridors, Nigeria",
    resourceType: "photograph",
    relatedProject: "proj-tomato-ghp",

    verificationStatus: "verified",
  },
  {
    id: "gal-greenport",
    featured: true,
    src: "/images/hero-greenport-cea.jpg",
    alt: "Modern Controlled Environment Agriculture greenhouse growing tomatoes and peppers",
    title: "Controlled Environment Agriculture & Horticulture",
    category: "Greenport Nigeria Project",
    categories: ["horticulture"],
    caption:
      "Protected greenhouse cultivation systems advancing year-round horticultural productivity, precision irrigation, and resilient urban-rural food supply chains.",
    tags: ["project", "horticulture", "greenhouse", "cea"],
    date: "2022",
    location: "Nigeria",
    resourceType: "photograph",
    relatedProject: "proj-greenport-cea",

    verificationStatus: "verified",
  },
  {
    id: "gal-rice-belt",
    alt: "Lush irrigated Nigerian paddy rice fields meeting modern grain aggregation infrastructure",
    title: "Staple Grain Value Chains & Aggregation",
    category: "Rice Cluster Mapping & Policy",
    categories: ["value-chains", "data-policy"],
    caption:
      "Mapping production corridors across 18 major rice-producing states to align smallholder aggregation, modular milling, and investment planning.",
    tags: ["project", "rice", "value-chain", "mapping"],
    date: "2017",
    location: "18 Major Rice-Producing States, Nigeria",
    resourceType: "photograph",
    relatedProject: "proj-rice-mapping",
    verificationStatus: "verified",
  },
  {
    id: "gal-smallholder",
    alt: "Field capacity-building session with smallholder farmers in Nigeria",
    title: "Smallholder Capacity Building & Field Diagnostics",
    category: "JMSF Agribusiness · Field Delivery",
    categories: ["smallholder", "fieldwork"],
    caption:
      "Structured farmer training and livelihood diagnostics reaching thousands of smallholder poultry and crop producers across Edo State and rural Nigeria.",
    tags: ["project", "smallholder", "training", "capacity-building"],
    date: "2024",
    location: "Edo State, Nigeria",
    resourceType: "photograph",
    relatedProject: "proj-edo-poultry",

    verificationStatus: "verified",
  },
  {
    id: "gal-data-desk",
    alt: "Geospatial agricultural cluster heatmap and executive policy briefs on light oak desk",
    title: "Evidence-Based Agricultural Policy & Intelligence",
    category: "Research & Advisory",
    categories: ["data-policy"],
    caption:
      "Translating granular geospatial cluster data and field diagnostics into actionable policy briefs and bankable agribusiness investment frameworks.",
    tags: ["research", "data", "policy", "advisory"],
    date: "2017",
    location: "Nigeria",
    resourceType: "photograph",
    relatedProject: "proj-rice-mapping",
    verificationStatus: "verified",
  },
  {
    id: "gal-broadcast",
    alt: "Financial news television studio setting during an agribusiness policy interview",
    title: "National & Continental Economic Broadcast Commentary",
    category: "Media & Thought Leadership",
    categories: ["broadcast"],
    caption:
      "Contributing evidence-based sector perspectives on CNBC Africa covering grain markets, climate resilience, trade policy, and agricultural self-sufficiency.",
    tags: ["media", "broadcast", "cnbc", "speaking"],
    date: "2023",
    location: "Lagos / Johannesburg Broadcast",
    resourceType: "photograph",
    relatedMedia: "media-cnbc-2023",
    verificationStatus: "verified",
  },
  {
    id: "gal-portrait",
    src: "/images/richard-portrait.jpg",
    alt: "Executive portrait of Richard Ogundele, FIAMN",
    title: "Richard Ogundele, FIAMN – Executive Portrait",
    category: "Executive Profile",
    categories: ["portraits"],
    caption:
      "Over 25 years of executive leadership advancing agricultural value chains, market systems development, and public-private partnerships across Nigeria and Africa.",
    tags: ["portrait", "executive", "profile"],
    date: "2024",
    resourceType: "photograph",
    verificationStatus: "verified",
  },
  {
    id: "gal-jmsf",
    featured: true,
    src: "/images/jmsf-appointment.jpg",
    alt: "JMSF Agribusiness Nigeria Limited executive appointment",
    title: "JMSF Agribusiness Nigeria Limited",
    category: "Founder & CEO · Private Advisory Practice",
    categories: ["forums", "data-policy"],
    caption:
      "Founder-led agribusiness advisory and private-sector development practice delivering value chain diagnostics, market systems design and smallholder capacity programmes for multilateral, bilateral and corporate partners.",
    tags: ["institutional", "jmsf", "advisory", "agribusiness"],
    date: "2018",
    location: "Abuja, Nigeria",
    resourceType: "photograph",
    relatedAppointment: "jmsf",
    verificationStatus: "verified",
  },
  // ------------------------------------------------------------------
  // Image library archive (public/images/library)
  // Captions are deliberately neutral: programme, date and location are
  // only stated where the inventory or visible evidence confirms them.
  // verificationStatus: verified | probable | needs_confirmation
  // ------------------------------------------------------------------
  {
    id: "gal-lib-gems4-livestock-01",
    src: "/images/library/GEMS4_Livestock_Value_Chain_Field_Visit_Richard_Ogundele.jpeg",
    alt: "Richard Ogundele standing in a livestock holding area among cattle",
    title: "Livestock Value Chain Field Visit",
    category: "Field Engagement",
    categories: ["value-chains", "fieldwork"],
    caption:
      "Richard Ogundele is pictured among cattle. [The programme, location and date are still to be confirmed.]",
    tags: ["fieldwork", "livestock", "gems4"],
    resourceType: "photograph",

    verificationStatus: "probable",
  },
  {
    id: "gal-lib-gems4-portrait-02",
    src: "/images/library/GEMS4_Richard_Ogundele_Portrait_Event_Backdrop.jpeg",
    alt: "Portrait of Richard Ogundele wearing a GEMS4-branded lanyard",
    title: "GEMS4 Event Portrait",
    category: "Professional Portrait",
    categories: ["portraits", "forums"],
    caption:
      "Richard is pictured at a GEMS4-branded event. [The occasion and date are still to be confirmed.]",
    tags: ["portrait", "gems4", "recognition"],
    resourceType: "photograph",

    verificationStatus: "probable",
  },
  {
    id: "gal-lib-field-assessment-03",
    src: "/images/library/Agricultural_Field_Assessment_Person_On_Cultivated_Land.jpeg",
    alt: "A person standing in a cultivated agricultural field",
    title: "Agricultural Field Assessment",
    category: "Fieldwork",
    categories: ["fieldwork"],
    caption:
      "A person stands in a cultivated field. [The project and date are still to be confirmed.]",
    tags: ["fieldwork", "assessment"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-produce-crates-04",
    src: "/images/library/Fresh_Produce_Crates_Field_Stakeholder_Engagement.jpeg",
    alt: "Stakeholders standing beside stacked crates of fresh produce in a field",
    title: "Fresh Produce Crate Stakeholder Engagement",
    category: "Field Engagement",
    categories: ["rpc", "fieldwork"],
    caption:
      "A group stands beside stacked crates of fresh produce. [The project and date are still to be confirmed.]",
    tags: ["fieldwork", "produce", "crates"],
    resourceType: "photograph",
    verificationStatus: "probable",
  },
  {
    id: "gal-lib-geotag-edo-05",
    src: "/images/library/Agricultural_Field_Visit_GPS_Stamped_Photo_Edo_Nigeria.jpeg",
    alt: "Geotagged field visit photograph beside a building in Edo, Nigeria",
    title: "Geotagged Field Visit — Edo, Nigeria",
    category: "Fieldwork",
    categories: ["fieldwork", "smallholder"],
    caption:
      "A field visit photo with a camera stamp showing Edo, Nigeria, and 12 March 2024. [The project context is still to be confirmed.]",
    tags: ["fieldwork", "edo", "geotagged"],
    date: "12 March 2024",
    location: "Edo, Nigeria",
    resourceType: "photograph",
    verificationStatus: "probable",
  },
  {
    id: "gal-lib-tomato-trays-06",
    src: "/images/library/Tomato_Postharvest_Drying_Sorting_Trays.jpeg",
    alt: "Tomatoes spread across multiple drying and sorting trays",
    title: "Tomato Post-Harvest Sorting",
    category: "Post-Harvest Handling",
    categories: ["tomato"],
    caption:
      "Tomatoes are spread across sorting trays. [The facility and project are still to be confirmed.]",
    tags: ["postharvest", "tomato", "sorting"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-jmsf-poster-07",
    src: "/images/library/JMSF_Agribusiness_Data_Investment_Event_Poster.jpeg",
    alt: "JMSF promotional poster on data-informed agribusiness investment",
    title: "Data-Informed Agribusiness Investment Poster",
    category: "Thought Leadership",
    categories: ["data-policy"],
    caption:
      "Promotional poster framing agribusiness decisions as requiring a clear plan grounded in data.",
    tags: ["jmsf", "data", "investment", "poster"],
    resourceType: "document",
    relatedAppointment: "jmsf",

    verificationStatus: "probable",
  },
  {
    id: "gal-lib-truck-crates-08",
    src: "/images/library/Fresh_Produce_Transport_Truck_Crate_Logistics.jpeg",
    alt: "Truck carrying stacked crates of fresh produce",
    title: "Produce Crate Transport",
    category: "Market Logistics",
    categories: ["rpc"],
    caption:
      "A truck carries stacked produce crates. [The route, date and programme are still to be confirmed.]",
    tags: ["logistics", "crates", "transport"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-field-portrait-09",
    src: "/images/library/Richard_Ogundele_Field_Portrait_Livestock_Area.jpeg",
    alt: "Richard Ogundele in field clothing in a livestock-area setting",
    title: "Executive Field Portrait — Livestock Setting",
    category: "Executive Portrait",
    categories: ["portraits", "value-chains"],
    caption:
      "Richard is pictured beside a livestock pen. [The location and date are still to be confirmed.]",
    tags: ["portrait", "livestock", "fieldwork"],
    resourceType: "photograph",
    verificationStatus: "probable",
  },
  {
    id: "gal-lib-institutional-visit-10",
    src: "/images/library/Richard_Ogundele_Indoor_Institutional_Visit.jpeg",
    alt: "Richard Ogundele with a colleague in an indoor institutional setting",
    title: "Institutional Visit",
    category: "Institutional Engagement",
    categories: ["forums"],
    caption:
      "Richard is seen indoors with another visitor. [The organisation and occasion are still to be confirmed.]",
    tags: ["institutional", "visit"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-market-agg-13",
    src: "/images/library/Tomato_Wholesale_Market_Produce_Aggregation.jpg",
    alt: "Tomatoes arranged in crates and baskets at a wholesale market",
    title: "Wholesale Market Produce Aggregation",
    category: "Market Systems",
    categories: ["tomato"],
    caption:
      "Tomatoes are arranged in crates and baskets at a wholesale market. [The market and date are still to be confirmed.]",
    tags: ["tomato", "market", "aggregation"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-field-crates-14",
    src: "/images/library/Tomato_Crates_Field_Aggregation_Activity.jpg",
    alt: "Crates of tomatoes arranged on the ground in a field",
    title: "Field-Level Tomato Crate Aggregation",
    category: "Market Systems",
    categories: ["tomato", "rpc"],
    caption:
      "Crates of tomatoes are set out in a field. [The project and location are still to be confirmed.]",
    tags: ["tomato", "crates", "aggregation"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-rpc-stack-15",
    src: "/images/library/Stacked_Returnable_Plastic_Crates_Tomato_Supply_Chain.jpg",
    alt: "Stack of plastic produce crates used for tomato handling",
    title: "Returnable Plastic Crates in the Tomato Supply Chain",
    category: "Post-Harvest Handling",
    categories: ["rpc", "tomato"],
    caption:
      "A stack of plastic produce crates. [The crate type and project are still to be confirmed.]",
    tags: ["postharvest", "rpc", "tomato", "crates"],
    resourceType: "photograph",
    verificationStatus: "probable",
  },
  {
    id: "gal-lib-truck-road-16",
    src: "/images/library/Fresh_Produce_Crate_Transport_Truck_Road.jpg",
    alt: "Truck transporting a tall load of stacked produce crates",
    title: "Crate Transport on the Road",
    category: "Market Logistics",
    categories: ["rpc"],
    caption:
      "A truck transports stacked produce crates. [The route, date and programme are still to be confirmed.]",
    tags: ["logistics", "crates", "transport"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-greenport-event-17",
    featured: true,
    src: "/images/library/Greenport_Nigeria_Project_Official_Group_Event.jpg",
    alt: "Group photograph at an outdoor event before a Greenport Nigeria backdrop",
    title: "Greenport Nigeria Project Event",
    category: "Greenport Nigeria",
    categories: ["horticulture"],
    caption:
      "Group photograph at an outdoor event in front of Greenport Nigeria project branding.",
    tags: ["greenport", "event", "horticulture"],
    resourceType: "photograph",
    relatedProject: "proj-greenport-cea",

    verificationStatus: "probable",
  },
  {
    id: "gal-lib-greenport-stakeholders-18",
    src: "/images/library/Greenport_Nigeria_Project_Stakeholder_Group_Photograph.jpg",
    alt: "Project stakeholders photographed before the Greenport Nigeria backdrop",
    title: "Greenport Nigeria Stakeholder Group",
    category: "Greenport Nigeria",
    categories: ["horticulture"],
    caption:
      "Stakeholder group photograph in front of Greenport Nigeria project branding.",
    tags: ["greenport", "stakeholders", "horticulture"],
    resourceType: "photograph",
    relatedProject: "proj-greenport-cea",

    verificationStatus: "probable",
  },
  {
    id: "gal-lib-greenport-visit-19",
    src: "/images/library/Greenport_Nigeria_Project_Site_Stakeholder_Visit.jpg",
    alt: "Stakeholder group outside a project or institutional building",
    title: "Greenport Nigeria Site Visit",
    category: "Greenport Nigeria",
    categories: ["horticulture", "fieldwork"],
    caption:
      "A group visits a building. [The organisation and occasion are still to be confirmed.]",
    tags: ["greenport", "site-visit", "horticulture"],
    resourceType: "photograph",
    relatedProject: "proj-greenport-cea",

    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-training-21",
    src: "/images/library/Agricultural_Training_Workshop_Classroom_Session.jpg",
    alt: "Participants in a classroom-based agricultural training session",
    title: "Agricultural Training Workshop",
    category: "Capacity Development",
    categories: ["education", "smallholder"],
    caption:
      "Participants sit in a classroom session. [The programme and organiser are still to be confirmed.]",
    tags: ["training", "workshop", "capacity-building"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-cultivation-22",
    src: "/images/library/Agricultural_Field_Cultivation_Activity.jpg",
    alt: "Workers active across cultivated field rows",
    title: "Field Cultivation Activity",
    category: "Fieldwork",
    categories: ["fieldwork"],
    caption:
      "People work in a cultivated field. [The crop, location and project are still to be confirmed.]",
    tags: ["fieldwork", "cultivation"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-irrigation-23",
    src: "/images/library/Agricultural_Field_Irrigation_Water_Hose_Demonstration.jpg",
    alt: "Worker in a field with an irrigation hose laid across crops",
    title: "Field Irrigation Demonstration",
    category: "Fieldwork",
    categories: ["fieldwork", "horticulture"],
    caption:
      "A worker waters a cultivated field. [The crop and programme are still to be confirmed.]",
    tags: ["fieldwork", "irrigation"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-crates-vehicle-30",
    src: "/images/library/Returnable_Plastic_Crates_Loaded_Inside_Transport_Vehicle.jpeg",
    alt: "Plastic produce crates stacked inside a transport vehicle",
    title: "Crates Loaded in Transport Vehicle",
    category: "Post-Harvest Handling",
    categories: ["rpc"],
    caption:
      "Produce crates are loaded inside a truck. [The project is still to be confirmed.]",
    tags: ["postharvest", "rpc", "logistics"],
    resourceType: "photograph",
    verificationStatus: "probable",
  },
  {
    id: "gal-lib-crate-loading-31",
    src: "/images/library/Returnable_Plastic_Crate_Loading_Transport_Vehicle.jpeg",
    alt: "Worker beside stacked crates inside a transport vehicle",
    title: "Crate Loading for Transport",
    category: "Post-Harvest Handling",
    categories: ["rpc"],
    caption:
      "Crates are being loaded inside a truck. [The context and programme are still to be confirmed.]",
    tags: ["postharvest", "rpc", "loading"],
    resourceType: "photograph",
    verificationStatus: "probable",
  },
  {
    id: "gal-lib-retail-display-32",
    src: "/images/library/Fresh_Produce_Retail_Display_Supermarket.jpg",
    alt: "Retail display of packaged fresh produce in a supermarket",
    title: "Fresh Produce Retail Display",
    category: "Market Access",
    categories: ["tomato"],
    caption:
      "Fresh produce is displayed on supermarket shelves. [Any project connection is still to be confirmed.]",
    tags: ["retail", "market-access", "produce"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-market-handling-33",
    src: "/images/library/Tomato_Crates_Wholesale_Market_Handling.jpg",
    alt: "Workers handling produce crates in a wholesale market",
    title: "Wholesale Market Crate Handling",
    category: "Market Systems",
    categories: ["tomato"],
    caption:
      "People handle crates at a busy wholesale market. [The market and date are still to be confirmed.]",
    tags: ["market", "crates", "wholesale"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-market-trading-34",
    src: "/images/library/Wholesale_Market_Fresh_Produce_Trading.jpg",
    alt: "Traders handling baskets and crates of fresh produce",
    title: "Wholesale Produce Trading",
    category: "Market Systems",
    categories: ["tomato", "value-chains"],
    caption:
      "Traders sell fresh produce at a wholesale market. [The market and programme are still to be confirmed.]",
    tags: ["market", "wholesale", "produce"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-media-screenshot-35",
    src: "/images/library/Richard_Ogundele_Media_or_Social_Profile_Screenshot.jpeg",
    alt: "Mobile screenshot of a media or social profile interface",
    title: "Media Profile Screenshot",
    category: "Media",
    categories: ["broadcast"],
    caption:
      "A mobile screenshot of a media or social profile. [The platform and context are still to be confirmed.]",
    tags: ["media", "screenshot"],
    resourceType: "media_screenshot",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-field-group-36",
    src: "/images/library/Agribusiness_Field_Stakeholder_Group_Visit.jpeg",
    alt: "Group of stakeholders posed in an open agricultural field",
    title: "Field Stakeholder Group Visit",
    category: "Field Engagement",
    categories: ["fieldwork"],
    caption:
      "A group stands together in an agricultural field. [The project, participants and location are still to be confirmed.]",
    tags: ["fieldwork", "stakeholders"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-community-37",
    src: "/images/library/Agribusiness_Field_Community_Group_Engagement.jpeg",
    alt: "Group photograph in an agricultural or rural setting",
    title: "Field Community Engagement",
    category: "Field Engagement",
    categories: ["fieldwork", "smallholder"],
    caption:
      "A group gathers in a rural setting. [The project and participants are still to be confirmed.]",
    tags: ["fieldwork", "community"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-ripening-chart-38",
    src: "/images/library/Tomato_Ripening_Stages_Reference_Chart.jpeg",
    alt: "Chart showing six tomato ripening stages from green to red",
    title: "Tomato Ripening Stages Reference",
    category: "Technical Resource",
    categories: ["tomato", "education"],
    caption:
      "A chart illustrates six stages of tomato ripening. [The source and author are still to be confirmed.]",
    tags: ["tomato", "technical", "chart"],
    resourceType: "document",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-colour-code-39",
    src: "/images/library/Tomato_Colour_Code_Six_Ripening_Stages_Chart.jpeg",
    alt: "Illustrated chart of six tomato ripening colour stages",
    title: "Tomato Colour Code — Six Ripening Stages",
    category: "Technical Resource",
    categories: ["tomato", "education"],
    caption:
      "An illustrated chart shows tomato ripening stages by colour. [The chart's author is still to be confirmed.]",
    tags: ["tomato", "colour-code", "technical"],
    resourceType: "document",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-livestock-portrait-40",
    src: "/images/library/Richard_Ogundele_Livestock_Field_Engagement_Portrait.jpeg",
    alt: "Richard Ogundele pictured among cattle in a livestock holding area",
    title: "Livestock Field Engagement Portrait",
    category: "Field Engagement",
    categories: ["portraits", "value-chains"],
    caption:
      "Richard is pictured among cattle. [The programme and date are still to be confirmed.]",
    tags: ["livestock", "portrait", "fieldwork"],
    resourceType: "photograph",
    verificationStatus: "probable",
  },
  {
    id: "gal-lib-elite-40-42",
    src: "/images/library/Richard_Ogundele_Business_Elites_Africa_30_Influential_Executives_Feature.jpeg",
    alt: "Business Elites Africa recognition graphic for Africa's 30 Most Influential Executives",
    title: "Business Elites Africa — 30 Most Influential Executives",
    category: "Recognition",
    categories: ["awards"],
    caption:
      "Business Elites Africa included Richard in its 2023 feature on 30 executives from across Africa.",
    tags: ["recognition", "executive", "feature"],
    resourceType: "media_screenshot",
    relatedMedia: "media-bea-2023",
    sourceUrl:
      "https://businesselitesafrica.com/africas-30-most-influential-executives-of-2023/",
    sourceType: "publisher",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-tomato-engagement-43",
    src: "/images/library/Richard_Ogundele_Tomato_Crate_Field_Engagement.jpeg",
    alt: "Richard Ogundele beside a crate of tomatoes in an agricultural field",
    title: "Tomato Crate Field Engagement",
    category: "Field Engagement",
    categories: ["tomato", "fieldwork"],
    caption:
      "Richard stands beside a crate of tomatoes. [The project and date are still to be confirmed.]",
    tags: ["tomato", "fieldwork", "crates"],
    resourceType: "photograph",
    verificationStatus: "probable",
  },
  {
    id: "gal-lib-ripening-poster-45",
    src: "/images/library/Tomato_Ripening_Colour_Code_Reference_Poster.jpeg",
    alt: "Vertical poster illustrating tomato ripening colour stages",
    title: "Tomato Ripening Colour-Code Poster",
    category: "Technical Resource",
    categories: ["tomato", "education"],
    caption:
      "A poster shows tomato ripening stages. [The source and ownership are still to be confirmed.]",
    tags: ["tomato", "colour-code", "poster"],
    resourceType: "document",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-livestock-cattle-47",
    src: "/images/library/Richard_Ogundele_Livestock_Field_Visit_Cattle.jpeg",
    alt: "Richard Ogundele pictured among cattle in a livestock holding area",
    title: "Livestock Field Visit",
    category: "Field Engagement",
    categories: ["value-chains", "fieldwork"],
    caption:
      "Richard is pictured among cattle. [The programme, location and date are still to be confirmed.]",
    tags: ["livestock", "fieldwork"],
    resourceType: "photograph",
    verificationStatus: "probable",
  },
  {
    id: "gal-lib-quote-graphic-49",
    src: "/images/library/Richard_Ogundele_Agribusiness_Investment_Quote_Graphic.jpeg",
    alt: "Quote graphic featuring Richard Ogundele on investment and farming",
    title: "Agribusiness Investment Quote Graphic",
    category: "Thought Leadership",
    categories: ["data-policy"],
    caption:
      "Quote graphic on investment, patience and farming. Exact wording and original publication source to be verified.",
    tags: ["quote", "investment", "thought-leadership"],
    resourceType: "document",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-tv-screenshot-50",
    src: "/images/library/Richard_Ogundele_Television_Interview_Screenshot.jpeg",
    alt: "Television interview screenshot with on-screen programme graphics",
    title: "Television Interview Appearance",
    category: "Broadcast Media",
    categories: ["broadcast"],
    caption:
      "A television screenshot shows an interview with programme graphics. [The station, programme and date are still to be confirmed.]",
    tags: ["broadcast", "television", "interview"],
    resourceType: "media_screenshot",
    verificationStatus: "probable",
  },
  {
    id: "gal-lib-market-crates-52",
    src: "/images/library/Tomato_Wholesale_Market_Crate_Handling.jpeg",
    alt: "Tomatoes arranged in crates at a wholesale market handling area",
    title: "Wholesale Market Crate Staging",
    category: "Market Systems",
    categories: ["tomato"],
    caption:
      "Tomatoes are arranged in crates at a wholesale market. [The market, date and project are still to be confirmed.]",
    tags: ["tomato", "market", "crates"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-speaking-53",
    src: "/images/library/Richard_Ogundele_Conference_Speaking_Engagement.jpeg",
    alt: "Richard Ogundele speaking at a lectern during a conference",
    title: "Conference Speaking Engagement",
    category: "Speaking",
    categories: ["forums"],
    caption:
      "Richard speaks at a conference or business forum. [The event, organiser and date are still to be confirmed.]",
    tags: ["speaking", "conference", "forum"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-irrigation-alt-54",
    src: "/images/library/Agricultural_Field_Irrigation_Activity_Alternate.jpeg",
    alt: "Worker in a cultivated field with an irrigation line",
    title: "Field Irrigation Activity",
    category: "Fieldwork",
    categories: ["fieldwork", "horticulture"],
    caption:
      "A worker irrigates a field. [The crop, location and project are still to be confirmed.]",
    tags: ["fieldwork", "irrigation"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-tomato-group-55",
    src: "/images/library/Richard_Ogundele_Tomato_Crate_Field_Stakeholder_Group.jpeg",
    alt: "Richard Ogundele with stakeholders beside a crate of tomatoes",
    title: "Tomato Crate Stakeholder Group",
    category: "Field Engagement",
    categories: ["tomato", "fieldwork"],
    caption:
      "Richard and other people stand beside a crate of tomatoes in a field. [The project and date are still to be confirmed.]",
    tags: ["tomato", "fieldwork", "stakeholders"],
    resourceType: "photograph",
    verificationStatus: "probable",
  },
  {
    id: "gal-lib-geotag-achi-56",
    src: "/images/library/Agricultural_Field_Visit_GPS_Stamped_Photo_Achi_Edo.jpeg",
    alt: "GPS-stamped field visit photograph at Achi, Edo State",
    title: "Geotagged Field Visit — Achi, Edo",
    category: "Fieldwork",
    categories: ["fieldwork", "smallholder"],
    caption:
      "A GPS-stamped photo shows a field visit in Achi, Edo State. [The date and project context are still to be confirmed.]",
    tags: ["fieldwork", "edo", "geotagged"],
    location: "Achi, Edo State, Nigeria",
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-sorting-alt-57",
    src: "/images/library/Tomato_Postharvest_Sorting_Trays_Alternate.jpeg",
    alt: "Tomatoes arranged in shallow sorting and display trays",
    title: "Tomato Sorting Trays",
    category: "Post-Harvest Handling",
    categories: ["tomato"],
    caption:
      "Tomatoes are arranged in shallow trays. [The facility and process are still to be confirmed.]",
    tags: ["postharvest", "tomato", "sorting"],
    resourceType: "photograph",
    verificationStatus: "needs_confirmation",
  },
  {
    id: "gal-lib-gems4-poster-58",
    src: "/images/library/Richard_Ogundele_GEMS4_Recognition_or_Certificate_Poster.jpeg",
    alt: "Framed GEMS4-associated recognition poster",
    title: "GEMS4 Recognition Poster",
    category: "Recognition",
    categories: ["awards", "forums"],
    caption:
      "A framed poster with GEMS4 branding. [The award title, issuer and date are still to be confirmed.]",
    tags: ["gems4", "recognition", "poster"],
    resourceType: "document",

    verificationStatus: "needs_confirmation",
  },
  // ------------------------------------------------------------------
  // Broadcast video appearances (thumbnails are the publishers' official
  // video stills; playback happens on the Media & Recognition page)
  // ------------------------------------------------------------------
  {
    id: "gal-vid-cnbc-floods-2018",
    src: "https://i.ytimg.com/vi/PEv2cwCCAKY/hqdefault.jpg",
    alt: "CNBC Africa segment on floods threatening Nigeria's rice output",
    title: "Floods Threaten Nigeria's Rice Output",
    category: "CNBC Africa · Broadcast Interview",
    categories: ["broadcast"],
    caption:
      "Televised interview on flooding risks to Nigeria's rice output and import-substitution policy.",
    tags: ["video", "broadcast", "cnbc", "rice"],
    date: "October 2018",
    resourceType: "video",
    mediaType: "video",
    sourceUrl: "https://youtu.be/PEv2cwCCAKY",
    sourceType: "youtube",
    relatedMedia: "media-cnbc-floods-2018",
    verificationStatus: "verified",
  },
  {
    id: "gal-vid-cnbc-selfsuff-2019",
    featured: true,
    src: "/images/media-cnbc-feb-2019.jpg",
    alt: "CNBC Africa interview on Nigeria's journey to rice self-sufficiency",
    title: "Nigeria's Journey to Self-Sufficiency in Rice Production",
    category: "CNBC Africa · Broadcast Interview",
    categories: ["broadcast"],
    caption:
      "Televised assessment of Nigeria's domestic rice value chain expansion and remaining bottlenecks.",
    tags: ["video", "broadcast", "cnbc", "rice"],
    date: "February 2019",
    resourceType: "video",
    mediaType: "video",
    sourceUrl: "https://www.cnbcafrica.com/media/M_gGB0DeY2g/nigerias-journey-to-self-sufficiency-in-rice-production",
    sourceType: "publisher",
    relatedMedia: "media-cnbc-feb-2019",
    verificationStatus: "verified",
  },
  {
    id: "gal-vid-nta-2019",
    src: "https://i.ytimg.com/vi/iCFGhqzjKU4/hqdefault.jpg",
    alt: "NTA Network interview with agribusiness expert Richard Ogundele",
    title: "NTA Network Agribusiness Interview",
    category: "NTA Network · Broadcast Interview",
    categories: ["broadcast"],
    caption:
      "NTA Network interview with Richard Ogundele as an agribusiness expert in the evening news cycle.",
    tags: ["video", "broadcast", "nta", "interview"],
    date: "August 2019",
    resourceType: "video",
    mediaType: "video",
    sourceUrl: "https://youtu.be/iCFGhqzjKU4",
    sourceType: "youtube",
    relatedMedia: "media-nta-2019",
    verificationStatus: "probable",
  },
  {
    id: "gal-vid-gems4-retro-2018",
    src: "https://i.ytimg.com/vi/vTLJgOQx7Rs/hqdefault.jpg",
    alt: "GEMS4 agribusiness retrospective video thumbnail",
    title: "GEMS4 Agribusiness Retrospective",
    category: "Richard Ogundele · Video Feature",
    categories: ["broadcast", "forums"],
    caption:
      "Self-published retrospective on five and a half years as GEMS4 Group Intervention Manager – Agribusiness across rice and tomato value chains.",
    tags: ["video", "gems4", "retrospective"],
    date: "January 2018",
    resourceType: "video",
    mediaType: "video",
    sourceUrl: "https://youtu.be/vTLJgOQx7Rs",
    sourceType: "youtube",
    relatedMedia: "media-gems4-retro-2018",
    relatedAppointment: "coffey-gems4-gim",

    verificationStatus: "verified",
  },
  {
    id: "gal-vid-tvc-2019",
    src: "https://i.ytimg.com/vi/AZpVLyirm08/hqdefault.jpg",
    alt: "TVC News segment 'Agriculture in Nigeria'",
    title: "Agriculture in Nigeria — TVC News",
    category: "TVC News · Broadcast",
    categories: ["broadcast"],
    caption:
      "A TVC News segment on Nigerian agriculture. [Richard's participation is still to be confirmed.]",
    tags: ["video", "broadcast", "tvc"],
    date: "2019",
    resourceType: "video",
    mediaType: "video",
    sourceUrl: "https://youtu.be/AZpVLyirm08",
    sourceType: "youtube",
    relatedMedia: "media-tvc-2019",
    verificationStatus: "needs_confirmation",
  },
];
