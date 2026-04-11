import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const StageContext = createContext(null);

export const STAGE_SECTIONS = [
  { id: "hero", label: "Hi", emoji: "✨" },
  { id: "about", label: "Me", emoji: "🪴" },
  { id: "skills", label: "Skills", emoji: "🧩" },
  { id: "projects", label: "Builds", emoji: "🚀" },
  { id: "experience", label: "Journey", emoji: "🎬" },
  { id: "proofs", label: "Proof", emoji: "🏆" },
  { id: "contact", label: "Ping", emoji: "✉️" },
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function StageProvider({ children }) {
  const [activeId, setActiveId] = useState("hero");

  const index = useMemo(
    () => STAGE_SECTIONS.findIndex((s) => s.id === activeId),
    [activeId]
  );

  const go = useCallback((id) => {
    if (!STAGE_SECTIONS.some((s) => s.id === id)) return;
    setActiveId(id);
    requestAnimationFrame(() => scrollToId(id));
  }, []);

  const next = useCallback(() => {
    const i = STAGE_SECTIONS.findIndex((s) => s.id === activeId);
    const nextId = STAGE_SECTIONS[(i + 1) % STAGE_SECTIONS.length].id;
    setActiveId(nextId);
    requestAnimationFrame(() => scrollToId(nextId));
  }, [activeId]);

  const prev = useCallback(() => {
    const i = STAGE_SECTIONS.findIndex((s) => s.id === activeId);
    const nextId = STAGE_SECTIONS[(i - 1 + STAGE_SECTIONS.length) % STAGE_SECTIONS.length].id;
    setActiveId(nextId);
    requestAnimationFrame(() => scrollToId(nextId));
  }, [activeId]);

  useEffect(() => {
    const onKey = (e) => {
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  useEffect(() => {
    let observer;
    let cancelled = false;
    const t = requestAnimationFrame(() => {
      if (cancelled) return;
      const elements = STAGE_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
      if (!elements.length || cancelled) return;

      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting && e.target.id)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          const top = visible[0];
          if (top?.target?.id) setActiveId(top.target.id);
        },
        { root: null, rootMargin: "-72px 0px -45% 0px", threshold: [0.12, 0.25, 0.4] }
      );

      elements.forEach((el) => observer.observe(el));
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(t);
      observer?.disconnect();
    };
  }, []);

  const value = useMemo(
    () => ({
      activeId,
      go,
      next,
      prev,
      index,
      sections: STAGE_SECTIONS,
    }),
    [activeId, go, next, prev, index]
  );

  return <StageContext.Provider value={value}>{children}</StageContext.Provider>;
}

export function useStage() {
  const ctx = useContext(StageContext);
  if (!ctx) throw new Error("useStage must be used within StageProvider");
  return ctx;
}
