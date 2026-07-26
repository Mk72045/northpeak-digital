import heroImage from "../../../assets/hero.webp";

const HeroImage = () => {
  return (
    <div className="flex flex-1 justify-center">
      <img
        src={heroImage}
        alt="Developer working on a laptop"
        width="900"
        height="600"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="
          w-full
          max-w-md
          rounded-3xl
          shadow-xl
          md:max-w-xl
        "
      />
    </div>
  );
};

export default HeroImage;
