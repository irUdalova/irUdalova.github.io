import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        {/* About and Contact share one row */}
        <div className="border-border border-t py-20 md:py-28">
          <div className="content grid gap-12 md:grid-cols-[3fr_2fr] md:gap-16">
            <About />
            <Contact />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
