import { FaBars } from "react-icons/fa";

const MenuButton = ({ toggleMenu }) => {
  return (
    <button
      onClick={toggleMenu}
      className="text-2xl text-gray-700 lg:hidden"
      aria-label="Open menu"
    >
      <FaBars />
    </button>
  );
};

export default MenuButton;