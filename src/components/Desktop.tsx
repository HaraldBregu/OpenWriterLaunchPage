import { useEffect, useRef } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { Icon } from "./Icons";
import { renderMarkdown } from "@/lib/markdown";
import { Sounds } from "@/lib/sounds";
import type { Page } from "@/lib/seed";

interface SidebarProps {
  pages: Page[];
  activeId: string;
  onPick: (id: string) => void;
}

function Sidebar({ pages, activeId, onPick }: SidebarProps) {
  const docs = pages.filter((p) => p.section === "Documents");
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="workspace-tile">
          <Icon.OpenWriter />
        </div>
        <div className="workspace-text">
          <div className="label">Workspace</div>
          <div className="name">OpenWriter HQ</div>
        </div>
      </div>

      <div className="sidebar-utility">
        <div className="util-item">
          <Icon.Home className="icon" />
          <span>Home</span>
        </div>
        <div className="util-item">
          <Icon.Plus className="icon" />
          <span>Document</span>
        </div>
        <div className="util-item">
          <Icon.Search className="icon" />
          <span>Search</span>
        </div>
      </div>

      <div className="sidebar-section">Documents</div>
      <div className="sidebar-tree">
        {docs.map((p) => (
          <div
            key={p.id}
            className={`tree-item simple ${p.id === activeId ? "active" : ""}`}
            onClick={() => onPick(p.id)}
          >
            <span className="label">{p.title}</span>
          </div>
        ))}
      </div>

      <div className="sidebar-section">Resources</div>
      <div className="sidebar-resources">
        <div className="tree-item">
          <Icon.Doc className="icon" />
          <span className="label">Contents</span>
        </div>
        <div className="tree-item">
          <Icon.Image className="icon" />
          <span className="label">Images</span>
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="user-avatar">U</div>
        <div className="user-info">
          <div className="user-name">User</div>
          <div className="user-email">user@example.com</div>
        </div>
        <div className="user-more">
          <Icon.Dots style={{ width: 14, height: 14 }} />
        </div>
      </div>
    </aside>
  );
}

function EditorHeader({ page }: { page: Page }) {
  return (
    <header className="editor-header">
      <div className="breadcrumb">{page.title}</div>
      <div className="editor-actions">
        <div className="icon-btn" title="Undo"><Icon.Undo /></div>
        <div className="icon-btn" title="Redo"><Icon.Redo /></div>
        <div className="icon-btn" title="History"><Icon.History /></div>
        <div className="icon-btn" title="Info"><Icon.Info /></div>
      </div>
    </header>
  );
}

interface EditorProps {
  page: Page;
  onMount: (el: HTMLDivElement) => void;
  aiPulse: boolean;
}

function Editor({ page, onMount, aiPulse }: EditorProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = renderMarkdown(page.body);
    onMount(ref.current);
  }, [page.id, page.body, onMount]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key.length === 1 || e.key === "Backspace" || e.key === "Enter" || e.key === " ") {
      Sounds.typing();
    }
  };

  return (
    <div className="editor-pane">
      <EditorHeader page={page} />
      <div className="editor-scroll">
        <div className="editor-doc">
          <div className="doc-meta">
            <span>Last edited 2 min ago</span>
            <span>·</span>
            {aiPulse ? (
              <span className="ai-pulse">
                <span className="pulse" />
                AI is editing…
              </span>
            ) : (
              <span>Synced</span>
            )}
          </div>
          <div
            ref={ref}
            className="editor-content"
            contentEditable
            suppressContentEditableWarning
            spellCheck={false}
            onKeyDown={onKeyDown}
          />
        </div>
      </div>
    </div>
  );
}

interface DesktopAppProps {
  pages: Page[];
  activeId: string;
  setActiveId: (id: string) => void;
  registerEditor: (el: HTMLDivElement) => void;
  aiPulse: boolean;
  phone: ReactNode;
}

export function DesktopApp({ pages, activeId, setActiveId, registerEditor, aiPulse, phone }: DesktopAppProps) {
  const active = pages.find((p) => p.id === activeId) || pages[0];
  return (
    <div className="desktop">
      <div className="desktop-inner">
        <div className="desktop-titlebar">
          <div className="traffic">
            <span />
            <span />
            <span />
          </div>
          <div className="titlebar-nav">
            <div className="icon-mini"><Icon.Sidebar /></div>
            <div className="icon-mini"><Icon.ArrowLeft /></div>
            <div className="icon-mini"><Icon.ArrowRight /></div>
          </div>
          <div className="titlebar-title">OpenWriter — {active.title}</div>
        </div>
        <div className="app-body">
          <Sidebar pages={pages} activeId={activeId} onPick={setActiveId} />
          <Editor page={active} onMount={registerEditor} aiPulse={aiPulse} />
        </div>
      </div>
      {phone}
    </div>
  );
}
