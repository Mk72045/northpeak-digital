import Container from "../../common/container";
import ContactForm from "./ContactForm";

const Contact = () => {
  return (
    <section id="contact" className="below-fold bg-slate-50 py-20">
      <Container>
        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-wider text-blue-600">
            CONTACT
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            Let's Build Something Great Together
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            Have a project in mind? We'd love to hear from you. Fill out the
            form below and we'll get back to you soon.
          </p>
        </div>

        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
};

export default Contact;
