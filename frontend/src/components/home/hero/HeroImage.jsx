const HeroImage = () => {
  return (
    <div className="flex flex-1 justify-center">
      <picture>
        <source media="(max-width: 768px)" srcSet="/hero-mobile.webp" />
        <img
          src="/hero.webp"
          alt="Developer working on a laptop"
          width="800"
          height="533"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="
            aspect-[800/533]
            h-auto
            w-full
            max-w-md
            rounded-3xl
            shadow-xl
            md:max-w-xl
          "
        />
      </picture>
    </div>
  );
};

export default HeroImage;
