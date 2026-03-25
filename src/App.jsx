import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Authority from "./components/Authority";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="site-shell">
      <Header />

      <main>
        <Hero />
        <About />
        <Services />
        <Authority />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}