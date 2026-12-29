/**
 * Everything on the page comes from this file.
 * Replace each X with your own details and you have your own portfolio.
 */

export interface Link {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  when: string;
  text: string;
  tools: string[];
  /** Which drawing to show until you have a screenshot. */
  art: "network" | "calendar" | "chip" | "code";
  /** Your own picture, for example "/project-1.webp" in the public folder. */
  image?: { src: string; alt: string };
  numbers?: Array<{ value: string; label: string }>;
  link?: Link;
}

export interface Step {
  title: string;
  place: string;
  when: string;
  text: string;
}

export interface Post {
  topic: string;
  title: string;
  intro: string;
  more: string;
}

export interface Content {
  name: string;
  initials: string;
  place: string;
  email: string;
  headline: { first: string; second: string };
  intro: string[];
  ticker: string[];
  social: Link[];
  about: { title: string; text: string[]; roles: Array<{ name: string; text: string }> };
  projects: Project[];
  journey: Step[];
  posts: Post[];
  last: { title: string; text: string };
}

export const content: Content = {
  name: "X",
  initials: "X",
  place: "City X",
  email: "x@example.com",
  headline: { first: "I make X.", second: "Next is X." },
  intro: [
    "I'm X, a X based in City X. I make X for people who need X.",
    "Use this space for one or two sentences that only you could write.",
  ],
  ticker: ["Skill X", "Tool X", "Language X", "Hobby X", "Service X", "Topic X"],
  social: [
    { label: "LinkedIn", url: "https://example.com/linkedin" },
    { label: "GitHub", url: "https://example.com/github" },
    { label: "Instagram", url: "https://example.com/instagram" },
  ],
  about: {
    title: "A bit about X",
    text: [
      "Say how you started. I got into X because of X, and I stayed because of X.",
      "Then say what you do now and what you want to do next. Short and honest works best.",
    ],
    roles: [
      { name: "Role X", text: "What you do in this role, in one line." },
      { name: "Role X", text: "A result you're proud of, with a real number." },
      { name: "Role X", text: "What people usually ask you for help with." },
    ],
  },
  projects: [
    {
      title: "Project X",
      when: "Month X to Month X",
      text: "What was the problem? What did you make? What changed after? Three short answers are enough for your biggest project.",
      tools: ["Tool X", "Tool X", "Tool X", "Tool X"],
      art: "network",
      numbers: [
        { value: "X", label: "users" },
        { value: "X", label: "pages" },
        { value: "X", label: "weeks" },
      ],
      link: { label: "See Project X", url: "https://example.com" },
    },
    {
      title: "Project X",
      when: "Year X",
      text: "Who was it for and what does it do? Say which part you built.",
      tools: ["Tool X", "Tool X"],
      art: "calendar",
      link: { label: "See Project X", url: "https://example.com" },
    },
    {
      title: "Project X",
      when: "Year X",
      text: "Something you made for fun is fine too. Say what you learned from it.",
      tools: ["Tool X", "Tool X", "Tool X"],
      art: "chip",
    },
    {
      title: "Project X",
      when: "Year X",
      text: "A school project fits here. Say what you would do better today.",
      tools: ["Tool X", "Tool X"],
      art: "code",
      link: { label: "See the code", url: "https://example.com" },
    },
  ],
  journey: [
    { title: "Job X", place: "Company X", when: "Year X to now", text: "What you look after and one thing you made better." },
    { title: "Job X", place: "Company X", when: "Year X to Year X", text: "What you did there and what you learned." },
    { title: "Program X", place: "School X", when: "Year X to Year X", text: "What you studied and your favourite subject." },
  ],
  posts: [
    { topic: "Topic X", title: "What I learned from X", intro: "Two lines that make people want to read more.", more: "The rest of the story goes here. Keep it short, and end with something the reader can use." },
    { topic: "Topic X", title: "Why I like X", intro: "Pick something you use every day.", more: "Say what is good about it, and also what isn't. People trust honest writing." },
    { topic: "Topic X", title: "How I fixed X", intro: "A small problem and how you solved it.", more: "Write the steps in the order you did them. Someone else has the same problem right now." },
  ],
  last: { title: "Call X.", text: "Have an idea about X? Send me an email. Thor will keep the lights on." },
};
