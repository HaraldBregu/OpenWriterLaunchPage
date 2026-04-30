import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./components/Icons";
import { DownloadButton } from "./components/DownloadButton";
import { DesktopApp } from "./components/Desktop";
import { Phone } from "./components/Phone";
import {
  TweaksPanel,
  TweakSection,
  TweakRadio,
  TweakText,
  TweakButton,
  useTweaks,
} from "./components/TweaksPanel";
import { SEED_PAGES, SEED_MESSAGES, nowTime, type Message } from "./lib/seed";
import { askAgent, applyEditToDoc } from "./lib/agent";

const TWEAK_DEFAULTS = {
  theme: "default",
  headline: "A wiki that <em>writes itself</em> while you're away.",
  subhead:
    "OpenWriter is a markdown wiki for desktop with an AI editor that lives in your chat. Direct it from anywhere — your doc keeps moving.",
};

export function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [pages] = useState(SEED_PAGES);
  const [activeId, setActiveId] = useState("first-post");
  const [messages, setMessages] = useState<Message[]>(SEED_MESSAGES);
  const [typing, setTyping] = useState(false);
  const [aiPulse, setAiPulse] = useState(false);
  const editorElRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    if (tweaks.theme === "default") rootRef.current.removeAttribute("data-theme");
    else rootRef.current.dataset.theme = tweaks.theme;
  }, [tweaks.theme]);

  const registerEditor = useCallback((el: HTMLDivElement) => {
    editorElRef.current = el;
  }, []);

  const onSend = useCallback(
    async (text: string) => {
      const userMsg: Message = { from: "me", text, time: nowTime() };
      setMessages((prev) => [...prev, userMsg]);
      setTyping(true);
      const active = pages.find((p) => p.id === activeId);
      const docBody = editorElRef.current
        ? editorElRef.current.innerText
        : active?.body || "";
      const result = await askAgent([...messages, userMsg], text, docBody);
      await new Promise((r) => setTimeout(r, 600));
      setTyping(false);
      setMessages((prev) => [...prev, { from: "ai", text: result.reply, time: nowTime() }]);
      if (result.edit && active) {
        setAiPulse(true);
        await new Promise((r) => setTimeout(r, 400));
        applyEditToDoc(editorElRef.current, result.edit);
        setMessages((prev) => [
          ...prev,
          {
            kind: "action",
            text: `Edited ${active.title} · added ${result.edit!.heading.replace(/^#+\s*/, "")}`,
          },
        ]);
        setTimeout(() => setAiPulse(false), 2000);
      }
    },
    [messages, pages, activeId],
  );

  return (
    <div ref={rootRef} className="landing-root">
      <div className="bg-grid" />
      <div className="page">
        <nav className="nav">
          <div className="nav-left">
            <div className="brand">
              <div className="brand-mark">
                <Icon.OpenWriter style={{ width: 13, height: 13 }} />
              </div>
              OpenWriter
            </div>
          </div>
          <div className="nav-right">
            <div className="nav-links">
              <a href="#">Product</a>
              <a href="#">Docs</a>
              <a href="#">Changelog</a>
              <a href="#">Pricing</a>
            </div>
            <a className="btn btn-sm" href="#">
              Sign in
            </a>
          </div>
        </nav>

        <section className="hero">
          <div className="eyebrow">
            <span className="dot" />
            v1.4 · The phone-edit release
          </div>
          <h1 className="headline" dangerouslySetInnerHTML={{ __html: tweaks.headline }} />
          <p className="subhead">{tweaks.subhead}</p>
          <div className="cta-row">
            <DownloadButton />
            <a
              className="btn btn-ghost"
              href="https://github.com/HaraldBregu/OpenWriter"
              target="_blank"
              rel="noreferrer noopener"
            >
              <Icon.Github style={{ width: 15, height: 15 }} /> View on GitHub
            </a>
          </div>
          <div className="cta-meta">
            <span>Open source</span>
            <span className="sep" />
            <span>MIT licensed</span>
            <span className="sep" />
            <span>v1.4 — May 2026</span>
          </div>
        </section>

        <section className="stage">
          <div className="stage-inner">
            <DesktopApp
              pages={pages}
              activeId={activeId}
              setActiveId={setActiveId}
              registerEditor={registerEditor}
              aiPulse={aiPulse}
              phone={<Phone messages={messages} onSend={onSend} typing={typing} />}
            />
            <div className="helper left">
              <span>Type freely · markdown renders live</span>
              <span className="helper-line" />
            </div>
            <div className="helper right">
              <span className="helper-line" />
              <span>Try: "add a paragraph about why I started"</span>
            </div>
          </div>
        </section>

        <section className="notebook">
          <div className="notebook-head">
            <div className="notebook-eyebrow">FROM THE NOTEBOOK</div>
            <h2 className="notebook-title">Drafts in the wild.</h2>
            <p className="notebook-sub">
              A peek at real posts written in OpenWriter — half-finished thoughts, late-night ideas, things
              the AI quietly tidied up while everyone was asleep.
            </p>
          </div>

          <div className="notebook-grid">
            <article className="post post-feature">
              <div className="post-tag">Essay · 12 min</div>
              <h3 className="post-title">The case against the empty page</h3>
              <p className="post-excerpt">
                Writing's hardest moment isn't the middle. It's the cursor blinking on a fresh page at 6:47
                in the morning. So we stopped showing them.
              </p>
              <div className="post-meta">
                <span className="post-author">Lena K.</span>
                <span className="dot-sep" />
                <span>Apr 24</span>
                <span className="ai-touched">✦ AI co-edited</span>
              </div>
              <div className="post-art" aria-hidden="true">
                <span className="art-line">#</span>
                <span className="art-line w70">_______________</span>
                <span className="art-line w50">__________</span>
                <span className="art-line w90">__________________</span>
              </div>
            </article>

            <article className="post">
              <div className="post-tag">Field note · 4 min</div>
              <h3 className="post-title">Field notes from a Tokyo cafe</h3>
              <p className="post-excerpt">
                A pocket-sized travelogue, dictated to the agent over three espressos.
              </p>
              <div className="post-meta">
                <span className="post-author">Diego A.</span>
                <span className="dot-sep" />
                <span>Apr 21</span>
              </div>
            </article>

            <article className="post">
              <div className="post-tag">Changelog · 2 min</div>
              <h3 className="post-title">v1.4 — the phone-edit release</h3>
              <p className="post-excerpt">
                Slash commands from chat, diff-by-default, and a quieter idle state.
              </p>
              <div className="post-meta">
                <span className="post-author">OpenWriter team</span>
                <span className="dot-sep" />
                <span>Apr 18</span>
                <span className="ai-touched">✦ AI co-edited</span>
              </div>
            </article>

            <article className="post">
              <div className="post-tag">Recipe · 3 min</div>
              <h3 className="post-title">A focaccia for thinking</h3>
              <p className="post-excerpt">
                Slow proof, salt-flake dimples, and the second draft of an unfinished essay.
              </p>
              <div className="post-meta">
                <span className="post-author">Sara M.</span>
                <span className="dot-sep" />
                <span>Apr 14</span>
              </div>
            </article>

            <article className="post">
              <div className="post-tag">Fiction · 8 min</div>
              <h3 className="post-title">Nel piccolo borgo di Valverde</h3>
              <p className="post-excerpt">
                Un racconto a margine — about a town that only exists between revisions.
              </p>
              <div className="post-meta">
                <span className="post-author">Tomás R.</span>
                <span className="dot-sep" />
                <span>Apr 09</span>
                <span className="ai-touched">✦ AI co-edited</span>
              </div>
            </article>

            <aside className="marginalia">
              <div className="marginalia-head">MARGINALIA</div>
              <ul className="marginalia-list">
                <li>
                  <span className="m-dot">→</span> "the agent rewrote my whole intro on the train. better
                  than mine."
                </li>
                <li>
                  <span className="m-dot">→</span> "told it 'less corporate' and it actually got quieter."
                </li>
                <li>
                  <span className="m-dot">→</span> "every doc has a chat now. weird, then necessary."
                </li>
                <li>
                  <span className="m-dot">→</span> "first tool that respects my .md files."
                </li>
                <li>
                  <span className="m-dot">→</span> "i write more because i can stop writing."
                </li>
              </ul>
              <a className="marginalia-link" href="#">
                Browse all 247 public posts →
              </a>
            </aside>
          </div>
        </section>

        <section className="feature-strip">
          <div>
            <div className="feat-num">01</div>
            <div className="feat-title">Markdown on disk</div>
            <div className="feat-desc">Every page is a plain .md file. No proprietary blob, no lock-in.</div>
          </div>
          <div>
            <div className="feat-num">02</div>
            <div className="feat-title">AI in your pocket</div>
            <div className="feat-desc">Direct your editor from a chat. It writes; you review the diff later.</div>
          </div>
          <div>
            <div className="feat-num">03</div>
            <div className="feat-title">Real-time co-write</div>
            <div className="feat-desc">Cursors, comments, and a full audit log of every change.</div>
          </div>
          <div>
            <div className="feat-num">04</div>
            <div className="feat-title">Local-first</div>
            <div className="feat-desc">Works offline. CRDT sync when you reconnect.</div>
          </div>
        </section>
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Theme">
          <TweakRadio
            label="Aesthetic"
            value={tweaks.theme}
            options={[
              { value: "default", label: "Slate-Teal" },
              { value: "graphite", label: "Graphite" },
              { value: "warm", label: "Warm" },
            ]}
            onChange={(v) => setTweak("theme", v)}
          />
        </TweakSection>
        <TweakSection title="Copy">
          <TweakText
            label="Headline (HTML allowed)"
            value={tweaks.headline}
            onChange={(v) => setTweak("headline", v)}
          />
          <TweakText label="Subhead" value={tweaks.subhead} onChange={(v) => setTweak("subhead", v)} />
        </TweakSection>
        <TweakSection title="Try the demo">
          <TweakButton
            label='Send: "add a paragraph about why I started"'
            onClick={() => onSend("add a paragraph about why I started")}
          />
          <TweakButton label='Send: "add pricing note"' onClick={() => onSend("add pricing note")} />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}
