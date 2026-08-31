// Atuva brand system data, transcribed from the brand guidelines.

// Primary: Atuva Plum. 600 is the brand colour.
// (The deck listed 400 with a copy-paste hex error; 400 is interpolated here.)
export const PLUM: { step: number; hex: string }[] = [
  { step: 50, hex: "#FBF1FA" },
  { step: 100, hex: "#F5DDF2" },
  { step: 200, hex: "#E8BFE3" },
  { step: 300, hex: "#D491CB" },
  { step: 400, hex: "#BE5CB0" },
  { step: 500, hex: "#9C408F" },
  { step: 600, hex: "#6F2F66" },
  { step: 700, hex: "#5A2352" },
  { step: 800, hex: "#41183B" },
  { step: 900, hex: "#280E24" },
];
export const PLUM_BRAND = "#6F2F66"; // 600

// Secondary: fruit "Hero" accents. One Hero per pack, never two.
export type Hero = { name: string; hex: string; family: string };
export const HEROES: Hero[] = [
  { name: "Strawberry", hex: "#F75454", family: "Familiar" },
  { name: "Banana", hex: "#FFEA7E", family: "Familiar" },
  { name: "Pineapple", hex: "#F59300", family: "Familiar" },
  { name: "Dragonfruit", hex: "#F4529F", family: "Unexpected" },
  { name: "Okra", hex: "#9CAB26", family: "Indian" },
  { name: "Beetroot", hex: "#8E1F47", family: "Unexpected" },
];

// Neutrals: whites, rosy-taupe sands, blacks.
export const NEUTRALS = {
  paper: "#FFFFFF",
  snow: "#FDFBF9",
  shell: "#FAF5F0", // the light "ground"
  sand100: "#F6F0EE",
  sand200: "#EBE0DC",
  sand300: "#D8C8C3",
  sand400: "#B8A49F",
  sand500: "#8D7873",
  plumBlack: "#1E0C1B",
  trueInk: "#17151A",
};

export const PERSONALITY = [
  { name: "Playful", color: "#F75454", body: "Light on its feet. Finds the fun in a snack without performing for a laugh." },
  { name: "Wholesome", color: "#F59300", body: "Good in the plainest sense. Nothing hidden, nothing to defend." },
  { name: "Curious", color: "#9CAB26", body: "Interested in produce, texture, process. Shares what it finds." },
  { name: "Modern", color: "#F4529F", body: "Clean, current, uncluttered. Never retro, never rustic-farmhouse." },
  { name: "Naturally indulgent", color: "#8E1F47", body: "A treat that happens to be produce, not produce pretending to be a treat." },
];

export const TIERS = [
  { name: "Familiar", color: "#F75454", items: ["Strawberry", "Banana", "Pineapple", "Carrot"], note: "Recognised instantly, bought without thinking. These fund the range but differentiate nothing." },
  { name: "Indian", color: "#9CAB26", items: ["Guava", "Chikoo", "Jamun", "Okra", "Sitaphal"], note: "Shoppers already have a relationship with these. Cheaper to source, harder to copy." },
  { name: "Unexpected", color: "#F59300", items: ["Beetroot", "Dragonfruit", "Jackfruit", "Bitter gourd"], note: "This tier is the brand. It proves the crunch promise on things nobody expects, and generates the word of mouth." },
];

// Eight ways to break the mark.
export const MISUSES = [
  { title: "Stretch or condense", note: "Never scale non-proportionally." },
  { title: "Rotate", note: "The lockup sits level, always." },
  { title: "Re-colour", note: "No fruit colours, only Plum 600." },
  { title: "Add effects", note: "No bevels, glows, or gradients." },
  { title: "Split the lockup", note: "Wordmark and leaves stay in one structure." },
  { title: "Re-typeset", note: "The optical adjustments would be lost." },
  { title: "Busy background", note: "No photography without a Shell ground." },
  { title: "Crowd it", note: "Nothing inside the clear-space zone." },
];
