import type { FounderProfileContent } from "@/types";

/**
 * Path of the founder's page. Every place that names Naveen links here, so keep it in
 * one constant and import it rather than typing the path again.
 */
export const founderPageHref = "/about/naveen-agnihotri";

/** Ways the founder is named in running text. The longest comes first so the full name is linked whole. */
export const founderNames = ["Naveen Agnihotri", "Naveen"];

/** Founder page copy (/about/naveen-agnihotri). The bio and photo are the approved versions. */
export const founderProfileContent: FounderProfileContent = {
  metadata: {
    title: "Dr. Naveen Agnihotri, Founder and CEO",
    description:
      "Dr. Naveen Agnihotri is the Founder and CEO of Plainflow. An AI entrepreneur and investor with a PhD from Columbia University and research at MIT, he has been building technology companies since 2005.",
  },
  homeLink: { label: "Home", href: "/" },
  eyebrow: "About the founder",
  name: { lead: "Dr. Naveen", highlight: "Agnihotri" },
  role: "Founder and CEO, Plainflow",
  intro: "Dr. Naveen Agnihotri is the Founder and CEO of Plainflow, which applies artificial intelligence to enterprise operations, including finance workflows and the undocumented exceptions that standard tools miss. Its AI agents run inside clients’ own systems to automate reconciliations, consolidations and reporting, with every figure traceable to source. An AI entrepreneur and investor, he has been building technology companies since 2005, with experience spanning financial services, healthcare, security and blockchain.",
  storyTitle: "The full story",
  story: [
    {
      label: "Research",
      text: "He holds a PhD from Columbia University, where he worked with Nobel laureate Eric Kandel on how the brain stores memories. He continued his research at MIT, developing algorithms inspired by the way the brain processes information. This background in neuroscience informed his subsequent work in artificial intelligence and its commercial applications.",
    },
    {
      label: "Before Plainflow",
      text: "Before Plainflow, Naveen co-founded Cumberland Labs with the global trading firm DRW, focusing on technology incubation. He previously served as Venture Partner and Head of AI at CerraCap Ventures, supporting investment and technology development across its portfolio.",
      companies: ["Cumberland Labs", "CerraCap Ventures"],
    },
    {
      label: "Earlier",
      text: "Earlier, he co-founded LenddoEFL, developing alternative-data credit scoring for financial institutions. His entrepreneurial career began with Milabra, where he built image and video analysis technology for applications including child safety, facial recognition and content moderation.",
      companies: ["LenddoEFL", "Milabra"],
    },
    {
      label: "In short",
      text: "Across these roles, his work has connected AI research, product development and investment with the practical needs of businesses.",
    },
  ],
  photo: {
    src: "/images/naveen-agnihotri-portrait.jpg",
    alt: "Dr. Naveen Agnihotri, Founder and CEO of Plainflow",
    width: 1200,
    height: 1200,
  },
  credentials: ["MIT", "Columbia"],
};
