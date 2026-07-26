import { lazy, Suspense } from "react";

import Hero from "../components/home/hero";

const Services = lazy(() => import("../components/home/services"));
const WhyChoose = lazy(() => import("../components/home/whyChoose"));
const Pricing = lazy(() => import("../components/home/pricing"));
const Contact = lazy(() => import("../components/home/contact"));

function Home() {
  return (
    <div>
      <Hero />
      <Suspense fallback={null}>
        <Services />
        <WhyChoose />
        <Pricing />
        <Contact />
      </Suspense>
    </div>
  );
}

export default Home;
