import { Commitments } from "./components/Commitments";
import { Courses } from "./components/Courses";
import { Cta } from "./components/Cta";
import { Curtain } from "./components/Curtain";
import { Demo } from "./components/Demo";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Process } from "./components/Process";
import { ProgressBar } from "./components/ProgressBar";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { useLang } from "./i18n/context";

export default function App() {
  const { t } = useLang();
  return (
    <>
      <a className="skip" href="#servicos">
        {t.skip}
      </a>
      <Curtain />
      <ProgressBar />
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Demo />
        <Process />
        <Commitments />
        <Courses />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
