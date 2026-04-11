import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import ProofLocker from "../components/ProofLocker";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import PlayfulBackdrop from "../components/PlayfulBackdrop";
import CursorGlow from "../components/effects/CursorGlow";
import FloatingDock from "../components/FloatingDock";
import StagePanel from "../components/StagePanel";
import { StageProvider } from "../context/StageContext";
import styles from "./Home.module.css";

const PANELS = [
  { key: "hero", band: "a", Comp: Hero },
  { key: "about", band: "b", Comp: About },
  { key: "skills", band: "a", Comp: Skills },
  { key: "projects", band: "b", Comp: Projects },
  { key: "experience", band: "a", Comp: Experience },
  { key: "proofs", band: "b", Comp: ProofLocker },
  { key: "contact", band: "a", Comp: Contact },
];

export default function Home() {
  return (
    <StageProvider>
      <PlayfulBackdrop />
      <CursorGlow />
      <div className={styles.shell}>
        <Navbar />
        <main className={styles.stage}>
          {PANELS.map(({ key, band, Comp }) => (
            <StagePanel key={key} band={band}>
              <Comp />
            </StagePanel>
          ))}
        </main>
        <FloatingDock />
        <Footer compact />
      </div>
    </StageProvider>
  );
}
