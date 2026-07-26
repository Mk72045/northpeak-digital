import Container from "../../common/container";
import QuickLink from "./QuickLInks";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-200">
      <Container className="py-12">
        {/* Top Footer */}
        <div className="grid grid-cols-1 gap-12 text-center md:grid-cols-2 lg:grid-cols-3 lg:gap-20">
          {/* Company */}
          <div className="lg:text-left">
            <h3 className="text-2xl font-bold text-white">NorthPeak Digital</h3>

            <p className="mt-4 leading-7">
              We build fast, modern, and responsive websites that help
              businesses grow online.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:text-center">
            <h4 className="mb-4 text-lg font-semibold text-white">
              Quick Links
            </h4>

            <ul className="space-y-3">
              <li>
                <a href="#hero" className="transition hover:text-white">
                  Home
                </a>
              </li>

              <li>
                <a href="#services" className="transition hover:text-white">
                  Services
                </a>
              </li>

              <li>
                <a href="#pricing" className="transition hover:text-white">
                  Pricing
                </a>
              </li>

              <li>
                <a href="#contact" className="transition hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-2 md:text-center lg:col-span-1">
            <h4 className="mb-4 text-lg font-semibold text-white">Follow Us</h4>

            <div className="flex justify-center gap-5 text-xl">
              <QuickLink href="#" ariaLabel="Facebook">
                <FaFacebookF aria-hidden="true" />
              </QuickLink>

              <QuickLink href="#" ariaLabel="Twitter">
                <FaTwitter aria-hidden="true" />
              </QuickLink>

              <QuickLink href="#" ariaLabel="LinkedIn">
                <FaLinkedinIn aria-hidden="true" />
              </QuickLink>

              <QuickLink href="#" ariaLabel="Instagram">
                <FaInstagram aria-hidden="true" />
              </QuickLink>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-sm">
          <p>
            © {new Date().getFullYear()} NorthPeak Digital. All rights reserved.
          </p>

          <p className="mt-2">
            Built for the Digital Heroes Web Development Assessment. Credit to{" "}
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-400 transition hover:underline"
            >
              Digital Heroes
            </a>
            .
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
