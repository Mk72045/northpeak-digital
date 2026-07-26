import DesktopMenu from "./DesktopMenu";
import MenuButton from "./MenuButton";
import MobileMenu from "./MobileMenu";
import Button from "../buttons/Button";
import Logo from "../logos/MainLogo";
// import Backdrop from "./Backdrop";

import useNavbar from "../../../hook/useNavbar";

const Navbar = () => {
  const { menuOpen, toggleMenu, closeMenu, navbarRef } = useNavbar();

  return (
    <header
      ref={navbarRef}
      className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 max-[420px]:px-3">
        <Logo />

        <DesktopMenu />

        <div className="flex items-center gap-4">
          {/* Desktop Button */}
          <div className="max-[512px]:text-sm ">
            <Button href="#contact">Get Started</Button>
          </div>

          {/* Mobile Menu Button */}
          <MenuButton toggleMenu={toggleMenu} />
        </div>
      </nav>

      <MobileMenu menuOpen={menuOpen} closeMenu={closeMenu} />
    </header>
  );
};

export default Navbar;
