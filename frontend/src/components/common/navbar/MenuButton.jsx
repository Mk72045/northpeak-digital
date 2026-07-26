import { FaBars } from "react-icons/fa";

const MenuButton = ({ toggleMenu }) => {
  return (
    <button
      type="button"
      onClick={toggleMenu}
      aria-label="Open menu"
      className="
        text-2xl
        text-gray-700
        lg:hidden
        rounded
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
      "
    >
      <FaBars aria-hidden="true" />
    </button>
  );
};

export default MenuButton;