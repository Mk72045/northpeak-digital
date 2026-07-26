import Container from "../../common/container";
import FeatureCard from "./FeatureCard";
import { features } from "./feature";

const WhyChoose = () => {
  return (
    <section id="why-us" className="below-fold bg-slate-50 py-20">
      <Container>
        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-wider text-blue-600">
            WHY CHOOSE US
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            We Build More Than Just Websites
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            We combine strategy, creativity, and technology to help your
            business grow with confidence.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {features.map((feature) => (
            <FeatureCard key={feature.number} {...feature} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyChoose;
