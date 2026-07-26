import Container from "../../common/container";
import PricingCard from "./PricingCard";

const plans = [
  {
    title: "Starter",
    price: "99",
    description: "Perfect for small businesses.",
    features: ["Responsive Website", "Basic SEO", "Email Support"],
  },
  {
    title: "Professional",
    price: "249",
    description: "Best for growing businesses.",
    featured: true,
    features: [
      "Custom Website",
      "Advanced SEO",
      "Performance Optimization",
      "Priority Support",
    ],
  },
  {
    title: "Enterprise",
    price: "499",
    description: "For large businesses and brands.",
    features: [
      "Everything in Professional",
      "Custom Integrations",
      "Dedicated Support",
      "Security Monitoring",
    ],
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="below-fold bg-white py-20">
      <Container>
        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-wider text-blue-600">
            PRICING
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            Flexible Plans For Every Business
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            Choose the package that best fits your business needs and scale with
            confidence.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard key={plan.title} {...plan} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Pricing;
