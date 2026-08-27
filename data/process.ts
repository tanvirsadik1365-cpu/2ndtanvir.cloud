export type ProcessStep = {
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    title: "Strategy",
    description:
      "We define the goal, audience, priorities, timeline and what success should look like.",
  },
  {
    title: "UX & Interface",
    description:
      "I organize each screen so people can understand it and take the next step easily.",
  },
  {
    title: "Frontend Build",
    description:
      "I turn the approved design into a fast experience for phones, tablets and computers.",
  },
  {
    title: "Backend System",
    description:
      "I connect accounts, data, payments, dashboards and other services when needed.",
  },
  {
    title: "SEO & Tracking",
    description:
      "I prepare search basics and measure the actions that matter to your business.",
  },
  {
    title: "Launch & Growth",
    description:
      "After careful testing, we launch and use real data to decide what to improve next.",
  },
];
