import { useMemo, useState } from "react";
import BuilderApp from "./components/BuilderApp";

type Notice = {
  id: string;
  message: string;
  type: "success" | "info" | "warn";
};

export default function App() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const buildLabel = useMemo(() => new Date().toLocaleDateString([], { month: "short", day: "numeric" }), []);

  const notify = (message: string, type: Notice["type"]) => {
    const id = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now());
    setNotices((current) => [{ id, message, type }, ...current].slice(0, 3));
    window.setTimeout(() => {
      setNotices((current) => current.filter((notice) => notice.id !== id));
    }, 4200);
  };

  return (
    <main className="pf-builder-preview-stage">
      <section className="pf-builder-phone-frame" aria-label="PocketFlow Builder phone preview">
        <div className="pf-builder-phone-speaker" aria-hidden="true" />
        <div className="pf-builder-statusbar" aria-hidden="true">
          <span>09:41</span>
          <span>PocketFlow Builder · {buildLabel}</span>
          <span>100%</span>
        </div>
        <div className="pf-builder-phone-screen">
          <BuilderApp onNotify={notify} />
        </div>
      </section>

      <div className="pf-builder-toast-stack" aria-live="polite">
        {notices.map((notice) => (
          <div key={notice.id} className={`pf-builder-toast pf-builder-toast-${notice.type}`}>
            {notice.message}
          </div>
        ))}
      </div>
    </main>
  );
}
