import Button from "../../common/buttons/Button";

const PricingCard = ({
  title,
  price,
  description,
  features,
  featured = false,
}) => {
  return (
    <div
      className={`rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
        featured
          ? "border-blue-600 bg-blue-600 text-white"
          : "border-gray-200 bg-white"
      }`}
    >
      {featured && (
        <span className="mb-4 inline-block rounded-full bg-white px-3 py-1 text-sm font-semibold text-blue-600">
          Most Popular
        </span>
      )}

      <h3 className="text-2xl font-bold">{title}</h3>

      <p className={`mt-2 ${featured ? "text-blue-100" : "text-gray-600"}`}>
        {description}
      </p>

      <h2 className="mt-6 text-5xl font-bold">
        ${price}
        <span className="text-lg font-normal">/mo</span>
      </h2>

      <ul className="mt-8 space-y-3">
        {features.map((feature) => (
          <li key={feature}>✓ {feature}</li>
        ))}
      </ul>

      <div className="mt-8">
        <Button href="#contact">Get Started</Button>
      </div>
    </div>
  );
};

export default PricingCard;
