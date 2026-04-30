import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";

export function DownloadButton() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="download-wrap" ref={ref}>
      <div className="download-btn" onClick={() => setOpen((o) => !o)}>
        <span className="label">
          <Icon.Apple style={{ width: 15, height: 15 }} /> Download for macOS
        </span>
        <span className="divider" />
        <span className="chev">
          <Icon.ChevronDown style={{ width: 14, height: 14 }} />
        </span>
      </div>
      {open && (
        <div className="os-menu">
          <div className="os-item">
            <Icon.Apple style={{ width: 15, height: 15 }} /> macOS
            <span className="os-arch">Universal</span>
          </div>
          <div className="os-item">
            <Icon.Windows style={{ width: 15, height: 15 }} /> Windows
            <span className="os-arch">x64</span>
          </div>
          <div className="os-item">
            <Icon.Linux style={{ width: 15, height: 15 }} /> Linux
            <span className="os-arch">.AppImage</span>
          </div>
        </div>
      )}
    </div>
  );
}
