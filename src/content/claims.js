// Design 2 copy that still needs Saif's confirmation before launch.
// Each value is shown on the site; change it here and it updates everywhere.
export const CLAIMS = {
  timeToLive: "7 days", // CONFIRM: how fast callers go live after kickoff
  hoursCoverage: "U.S. business hours (Eastern to Pacific)", // CONFIRM: shifts callers work
  contract: "Weekly or monthly billing, no long-term lock-in", // CONFIRM: minimum term / notice
  usHireRate: "$18–25/hr", // CONFIRM: comparison rate for a U.S. hire
  ourRate: "~$5/hr", // Starter: $433/mo for 20 hrs/wk ≈ 86 hrs/mo ≈ $5/hr
  tools: ["PropStream", "BatchLeads", "REsimpli", "GoHighLevel", "Podio", "Mojo Dialer"], // CONFIRM: tools the team works in
};

// Call recordings for the hero player. Add files to public/calls/ and list them here.
// Leave empty to show the "recordings coming soon" state.
export const CALL_SAMPLES = [
  // { title: "Seller agrees to a walkthrough", src: "/calls/walkthrough.mp3", length: "0:42" },
];
