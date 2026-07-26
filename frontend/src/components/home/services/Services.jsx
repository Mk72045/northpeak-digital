import Container from "../../common/container";
import ServiceCard from "./ServiceCard";
import servicesData from "./ServicesData";

const Services = () => {
  return (
    <section id="services" className="below-fold bg-white py-20">
      <Container>
        <div className="mb-14 text-center">
          <p className="font-semibold text-blue-600">OUR SERVICES</p>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            Solutions Designed For Growth
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            We provide end-to-end digital solutions that help businesses grow
            faster, improve customer experience, and build a strong online
            presence.
          </p>
        </div>

        <div
          className="
            grid
            gap-8

            sm:grid-cols-2
            xl:grid-cols-3
          "
        >
          {servicesData.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;
