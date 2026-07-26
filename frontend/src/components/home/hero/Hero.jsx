import Container from "../../common/container";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

const Hero = () => {
  return (
    <section
      id="hero"
      className="bg-slate-50 py-16 lg:flex lg:min-h-[90vh] lg:items-center"
    >
      <Container className=" flex flex-col  items-center  gap-10 lg:flex-row lg:gap-20 ">
        <HeroContent />
        <HeroImage />
      </Container>
    </section>
  );
};

export default Hero;
