import Navbar from "./components/Navbar";
import NovusScrollCanvas from "./components/NovusScrollCanvas";
import SEOContent from "./components/SEOContent";
import Services from "./components/Services";
import Reviews from "./components/Reviews";
import About from "./components/About";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import CelebritySpotlight from "./components/CelebritySpotlight";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative bg-black min-h-screen">
        <section id="home">
          <NovusScrollCanvas />
        </section>
        <SEOContent />
        <CelebritySpotlight />
        <Services />
        <Reviews />
        <About />
        <FAQ />
        <Contact />
      </main>
    </>
  );
}
