const HeroImage = () => {
  return (
    <div className="flex flex-1 justify-center">
      <img
        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900"
        alt="Web Development"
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
