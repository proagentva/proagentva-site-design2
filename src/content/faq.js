import { CLAIMS } from "./claims";

// Answers to what VA buyers ask before booking. Also published as FAQ structured data.
export const FAQ = [
  {
    q: "Who will be making the calls?",
    a: "A dedicated, trained caller from our team — not a freelancer marketplace. Callers are trained on real estate scripts and objection handling, and our Director of Operations & QA reviews call quality.", // CONFIRM wording
  },
  {
    q: "What hours do your callers work?",
    a: `Our callers work ${CLAIMS.hoursCoverage}, so they reach sellers when sellers pick up.`,
  },
  {
    q: "How fast can we get started?",
    a: `Most clients have callers live within ${CLAIMS.timeToLive} of the discovery call: we learn your market and buy box, set up scripts and CRM access, then launch.`,
  },
  {
    q: "Which tools do you work in?",
    a: `We work inside your existing stack, including ${CLAIMS.tools.join(", ")}. If you use something else, we'll learn it.`,
  },
  {
    q: "Is there a long-term contract?",
    a: `${CLAIMS.contract}. Prefer quarterly billing? You get an additional discount.`,
  },
  {
    q: "How does the cost compare to hiring in the U.S.?",
    a: `Our Starter plan is $433/mo for 20 hours a week — about ${CLAIMS.ourRate}, compared with roughly ${CLAIMS.usHireRate} for a U.S. hire before payroll taxes and benefits.`,
  },
];
