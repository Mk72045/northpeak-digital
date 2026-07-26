import Button from "../../common/buttons/Button";

const HeroButtons = () => {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
      <Button href="#contact">Get Started</Button>

      <a
        href="#services"
        className="rounded-lg border border-blue-600 px-6 py-2.5 font-medium text-blue-600 transition hover:bg-blue-50"
      >
        Our Services
      </a>
    </div>
  );
};

export default HeroButtons;
