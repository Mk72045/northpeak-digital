import { useEffect, useRef, useState } from "react";

const useNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navbarRef = useRef(null);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return {
    menuOpen,
    toggleMenu,
    closeMenu,
    navbarRef,
  };
};

export default useNavbar;