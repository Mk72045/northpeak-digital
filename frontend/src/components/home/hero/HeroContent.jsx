import HeroBadge from "./HeroBadge";
import HeroButtons from "./HeroButtons";

const HeroContent = () => {
  return (
    <div className="flex-1 text-center lg:text-left">
      <HeroBadge />

      <h1 className="mt-6 text-5xl font-bold leading-tight text-slate-900 lg:text-6xl">
        We Build Modern Websites That Grow Your Business
      </h1>

      <p className="mt-6 text-lg leading-8 text-gray-600">
        We help startups and businesses create beautiful, fast and responsive
        websites using modern web technologies.
      </p>

      <HeroButtons />
    </div>
  );
};

export default HeroContent;
