import type { BrandId } from "./brand";

export type Service = {
  slug: string;
  title: string;
  nav: string;
  lede: string;
  image?: BrandId;
  imagePosition?: string;
  paragraphs: string[];
  covers: string[];
  limit: string;
  related: { href: string; label: string }[];
};

export const services: Service[] = [
  {
    slug: "home-care",
    title: "Home care and domiciliary support",
    nav: "Home care",
    lede: "Visits in your own home, at the times that belong to your day.",
    image: "everyday-independence",
    imagePosition: "center 35%",
    paragraphs: [
      "Home care is support that comes to you. A care worker visits for the parts of the day you want help with, and leaves you with the rest of it. Getting up, washing and dressing, meals, the ordinary work of a house, and company for an errand or an outing all sit here. Daily home care is the same kind of support, named for a rhythm that repeats.",
      "You set that rhythm. A plan that made sense in March can be changed in June, with you, when life changes. The point is not a rota imposed on a household. It is help that fits the home you already live in.",
    ],
    covers: [
      "Getting up, washing and dressing",
      "Meals and drinks",
      "The ordinary work of the house",
      "Company for an errand, an appointment or an outing",
      "A plan that is reviewed as life changes",
    ],
    limit:
      "Medication and other clinical tasks are discussed only when We3Care is permitted and equipped to provide them. They are not included by default.",
    related: [
      { href: "/services/live-in-care", label: "Live-in care" },
      { href: "/services/respite-care", label: "Respite" },
      { href: "/services/companionship", label: "Companionship" },
    ],
  },
  {
    slug: "live-in-care",
    title: "Live-in care",
    nav: "Live-in care",
    lede: "A care worker lives in your home, so the support can stretch across the day and the night.",
    paragraphs: [
      "Live-in care is for a household where visits are no longer enough. A care worker lives in the home you already have. You keep your kitchen, your visitors and your timings. The house stays yours.",
      "This is not the same thing as supported living. Supported living usually means a tenancy of your own, with support arranged alongside it. The notes We3Care is working from describe a care worker in the person’s current home. They do not describe a tenancy, shared housing, or housing separated from the support.",
    ],
    covers: [
      "Support across the day in your own home",
      "Someone living in, rather than calling for set visits",
      "Your kitchen, your visitors and your timings kept in place",
      "A clear conversation about nights before any waking cover is assumed",
    ],
    limit:
      "Live-in care will be offered only where the nights, the staffing and the registration allow it. A care worker in the house overnight is not the same promise as someone awake for every hour.",
    related: [
      { href: "/services/supported-living", label: "Supported living" },
      { href: "/services/night-care", label: "Night care" },
      { href: "/services/home-care", label: "Home care" },
    ],
  },
  {
    slug: "supported-living",
    title: "Supported living",
    nav: "Supported living",
    lede: "A different arrangement from live-in care, and not one this site can offer yet.",
    paragraphs: [
      "Supported living usually means you hold your own tenancy, and support is arranged alongside that home. Live-in care means a care worker lives in the home you already have. The two are often spoken of as if they were one service. They are not.",
      "We3Care’s working notes describe a care worker in the person’s current home. They do not describe tenancies, shared housing, or a landlord. Until that model is confirmed, this page is here so families and professionals can see the difference, and so nobody is offered the wrong thing under the wrong name.",
    ],
    covers: [
      "Tell us if a tenancy with support alongside it is what you need",
      "We will say plainly if that is not something We3Care can arrange",
      "Live-in care remains the arrangement described in the current notes",
    ],
    limit:
      "Supported living is not confirmed. Nothing on this page is an offer of housing.",
    related: [
      { href: "/services/live-in-care", label: "Live-in care" },
      { href: "/how-care-begins", label: "How care begins" },
    ],
  },
  {
    slug: "respite-care",
    title: "Respite care",
    nav: "Respite",
    lede: "A break for the person who usually cares, in the home that is already known.",
    paragraphs: [
      "Respite is time. It might be a few hours so a family carer can leave the house, a few days, or a longer spell after illness or a stay in hospital. The person receiving support stays in their own home. The familiar kitchen and the familiar chair stay put.",
      "A break is agreed around what the household actually needs. It is not a standard package, and it is not automatically care through every night.",
    ],
    covers: [
      "A few hours in the day",
      "A few days",
      "A longer spell after illness or hospital",
      "The same home, rather than a move",
    ],
    limit:
      "Care through the night, or round the clock, is agreed only when the nights, the staffing and the registration allow it. It is not assumed.",
    related: [
      { href: "/services/home-care", label: "Home care" },
      { href: "/services/night-care", label: "Night care" },
      { href: "/services/live-in-care", label: "Live-in care" },
    ],
  },
  {
    slug: "night-care",
    title: "Night care",
    nav: "Night care",
    lede: "Some nights need a person who can be woken. Others need a care worker who stays awake.",
    paragraphs: [
      "Night care is a specific agreement, not a phrase added to a day visit. We talk about which night it actually is before either kind is offered. A sleeping night means someone is in the house and can be called. A waking night means a care worker stays awake.",
      "The difference matters. Families are often handed one word, night care, for two very different arrangements. We3Care will name which one is being discussed.",
    ],
    covers: [
      "A sleeping night, with someone in the house who can be woken",
      "A waking night, with a care worker who stays awake",
      "A conversation about which of those the night actually needs",
    ],
    limit:
      "Neither kind of night is offered until it has been talked through. Being awake for every hour after hospital or illness is not a published promise.",
    related: [
      { href: "/services/live-in-care", label: "Live-in care" },
      { href: "/services/respite-care", label: "Respite" },
      { href: "/services/home-care", label: "Home care" },
    ],
  },
  {
    slug: "companionship",
    title: "Companionship",
    nav: "Companionship",
    lede: "Time with another person, for the parts of the week that are about company rather than tasks.",
    image: "companionship",
    imagePosition: "center 40%",
    paragraphs: [
      "Companionship is conversation, a hobby, the shopping, a club, a place of worship, or a visit to someone you miss. Practical help can come along. The point is not being alone with the week.",
      "It can sit beside home care, or it can be the thing a person asks for on its own. Company is part of care. It is not a lesser version of it.",
    ],
    covers: [
      "Conversation and shared time",
      "A hobby, a game or a walk",
      "Shopping, a club, a place of worship, or a visit",
      "Practical help alongside the company, when you want it",
    ],
    limit:
      "Companionship is not a clinical service. Anything that needs a regulated clinical task is a separate conversation.",
    related: [
      { href: "/services/home-care", label: "Home care" },
      { href: "/services/specialist-support", label: "Specialist support" },
    ],
  },
  {
    slug: "specialist-support",
    title: "Specialist care and support",
    nav: "Specialist support",
    lede: "The same home, with more attention to a particular life.",
    image: "independent-living",
    imagePosition: "32% center",
    paragraphs: [
      "Some lives need the people around them to understand a condition, a disability, or the last stretch of time at home. The aim is still a familiar day: the chair you like, the meal you eat, the person you want to see.",
      "We3Care can talk about support shaped around dementia, Parkinson’s, a physical disability, a learning disability, or being at home towards the end of life. That list is the scope of the conversation. It is not a claim that every clinical task is already in place.",
    ],
    covers: [
      "Dementia",
      "Parkinson’s",
      "A physical disability",
      "A learning disability",
      "Being at home towards the end of life",
    ],
    limit:
      "Clinical tasks, including catheter care and help with medication, are agreed only when We3Care is permitted and equipped to provide them. End-of-life support here means practical help so someone can be at home. It is not a claim of a clinical palliative service.",
    related: [
      { href: "/services/home-care", label: "Home care" },
      { href: "/services/live-in-care", label: "Live-in care" },
      { href: "/services/companionship", label: "Companionship" },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
