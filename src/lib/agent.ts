import { renderMarkdown } from "./markdown";
import type { Message } from "./seed";

export interface Edit {
  kind: "append_section";
  heading: string;
  body: string;
}

export interface AgentReply {
  reply: string;
  edit: Edit | null;
}

declare global {
  interface Window {
    claude?: { complete: (prompt: string) => Promise<string> };
  }
}

export async function askAgent(history: Message[], userMsg: string, currentDocBody: string): Promise<AgentReply> {
  const sys = `You are OpenWriter AI, a markdown editing assistant in a Telegram-style chat. The user is writing in a markdown wiki on their desktop. You can suggest edits to their current page.\n\nCurrent page (markdown):\n"""\n${currentDocBody}\n"""\n\nReply in JSON only, with this exact shape:\n{\n  "reply": "<short, friendly chat message, max 2 sentences>",\n  "edit": null OR { "kind": "append_section", "heading": "## Heading", "body": "markdown body lines" }\n}\n\nOnly include "edit" when the user clearly asked for a doc change. Keep edits short (3-6 lines max).`;
  const convo = history
    .filter((m) => m.kind !== "action")
    .slice(-6)
    .map((m) => {
      const msg = m as Extract<Message, { from: "ai" | "me" }>;
      return `${msg.from === "me" ? "User" : "You"}: ${msg.text}`;
    })
    .join("\n");
  const prompt = `${sys}\n\nRecent chat:\n${convo}\nUser: ${userMsg}\n\nRespond with JSON only:`;
  try {
    if (window.claude?.complete) {
      const raw = await window.claude.complete(prompt);
      const match = raw.match(/\{[\s\S]*\}/);
      if (match) return JSON.parse(match[0]) as AgentReply;
    }
  } catch (e) {
    console.warn("AI fallback", e);
  }
  const lower = userMsg.toLowerCase();
  if (lower.includes("pricing") || lower.includes("price")) {
    return {
      reply: "Added a quick pricing note.",
      edit: {
        kind: "append_section",
        heading: "## Pricing note",
        body: "- Free with no AI\n- Pro $12/mo with the agent\n- Team adds co-editing",
      },
    };
  }
  if (lower.includes("paragraph") || lower.includes("why")) {
    return {
      reply: "Added a short paragraph.",
      edit: {
        kind: "append_section",
        heading: "## Why I started",
        body: "I wanted a place to keep the small things — the half-thoughts that usually slip away before they have time to turn into anything real.",
      },
    };
  }
  return { reply: "Got it — say the word and I'll write that into the doc.", edit: null };
}

export function applyEditToDoc(editorEl: HTMLElement | null, edit: Edit | null) {
  if (!editorEl || !edit) return;
  const md = `\n${edit.heading}\n\n${edit.body}\n`;
  const html = renderMarkdown(md);
  const wrap = document.createElement("div");
  wrap.innerHTML = html;
  Array.from(wrap.children).forEach((n) => n.setAttribute("data-ai-edit", ""));
  while (wrap.firstChild) editorEl.appendChild(wrap.firstChild);
  const scroller = editorEl.parentElement?.parentElement;
  if (scroller) scroller.scrollTo({ top: scroller.scrollHeight, behavior: "smooth" });
}
