import { About } from "./components/About";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-6 py-20">
        <Hero />
        <Projects />
        <Skills />
        <About />
      </main>
    </>
  );
}

export default App;
