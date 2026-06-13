import Sidebar from "../components/Sidebar";
import MeshMotif from "../components/MeshMotif";
import Hero from "../components/Hero";
import News from "../components/News";
import Projects from "../components/Projects";
import Writing from "../components/Writing";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="stage">
      <div className="shell">
        <Sidebar />
        <main className="main">
          <MeshMotif />
          <div className="content">
            <Hero />
            <News />
            <Projects />
            <Writing />
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}
