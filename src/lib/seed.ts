export interface Page {
  id: string;
  title: string;
  section: string;
  body: string;
}

export type Message =
  | { kind: "action"; text: string }
  | { kind?: undefined; from: "ai" | "me"; text: string; time: string };

export const SEED_PAGES: Page[] = [
  {
    id: "first-post",
    title: "My first post",
    section: "Documents",
    body: `# My first post\n\nThis is the beginning of something new.\nIt starts quietly, like a small light in a wide room.\n\n**But every beginning carries a kind of promise—the promise that words can grow, ideas can take shape, and ordinary moments can become something worth remembering.**\n\n\`\`\`\nSo here is the first step: simple, open, and full of possibility.\n\`\`\``,
  },
  {
    id: "example",
    title: "Example post",
    section: "Documents",
    body: `# Example post\n\nA short demo page.\n\n## Why OpenWriter\n\nPlain markdown, real wiki, AI on your phone.`,
  },
  {
    id: "long",
    title: "Long Post",
    section: "Documents",
    body: `# Long Post\n\nLonger thoughts about writing.\n\n## A few sections\n\n- Drafting in the morning\n- Editing in the evening\n- Letting the AI fill the gaps overnight`,
  },
  {
    id: "gen-paragraphs",
    title: "Simple generator in paragraphs",
    section: "Documents",
    body: `# Simple generator in paragraphs\n\nIdeas come in waves. The trick is to capture them before they break on the rocks.`,
  },
  {
    id: "gen",
    title: "Simple generator",
    section: "Documents",
    body: `# Simple generator\n\n- prompt\n- structure\n- review\n- ship`,
  },
  {
    id: "borgo",
    title: "Nel piccolo borgo di Valverde",
    section: "Documents",
    body: `# Nel piccolo borgo di Valverde\n\nUn racconto breve, scritto a margine.`,
  },
  {
    id: "uomo",
    title: "L'uomo che non c'era",
    section: "Documents",
    body: `# L'uomo che non c'era\n\nUna storia che inizia dove le altre finiscono.`,
  },
  {
    id: "horror",
    title: "Horror Story",
    section: "Documents",
    body: `# Horror Story\n\nIt was the silence that woke her, not the sound.`,
  },
  {
    id: "cinderella",
    title: "Cinderella",
    section: "Documents",
    body: `# Cinderella\n\nA classic, retold in margins.`,
  },
  {
    id: "biancaneve",
    title: "Biancaneve",
    section: "Documents",
    body: `# Biancaneve\n\nNel cuore della foresta, sette case piccole.`,
  },
];

export const SEED_MESSAGES: Message[] = [
  { from: "ai", text: "Morning! Want me to flesh out the first post a bit?", time: "9:14 AM" },
  { from: "me", text: "yes, add a paragraph about why I'm starting this", time: "9:16 AM" },
  { kind: "action", text: "Edited My first post · added 1 paragraph" },
  { from: "ai", text: "Done. Anything else? I can also draft a closing line.", time: "9:17 AM" },
];

export function nowTime(): string {
  const d = new Date();
  const h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, "0");
  const ap = h >= 12 ? "PM" : "AM";
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${m} ${ap}`;
}
