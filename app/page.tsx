import SiteNav from "../components/SiteNav";
import MeshMotif from "../components/MeshMotif";
import Hero from "../components/Hero";
import News from "../components/News";
import Projects from "../components/Projects";
import Writing from "../components/Writing";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="relative">
      <div className="mx-auto flex max-w-275 flex-col items-stretch side:flex-row-reverse side:items-start">
        <SiteNav />
        <main className="relative min-w-0 flex-1">
          <MeshMotif />
          <div className="relative z-10 mx-auto max-w-3xl space-y-16 px-6 py-12 side:px-11 side:py-14">
            <Hero />
            <News />
            <Projects />
            {/* <Writing /> */}
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}
