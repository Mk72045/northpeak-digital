import Hero from "../components/home/hero";
import Services from "../components/home/services";
import WhyChoose from "../components/home/whyChoose";
import Pricing from "../components/home/pricing";
import Contact from "../components/home/contact";

function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <WhyChoose />
      <Pricing />
      <Contact />
    </div>
  );
}

export default Home;
