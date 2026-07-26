import navigation from "../../../constants/navigation";
// import Button from "../buttons/Button";

const MobileMenu = ({ menuOpen, closeMenu }) => {
  return (
    <aside
      className={`
        fixed
        top-0
        left-0
        h-screen
        w-72
        bg-white
        shadow-xl
        z-50
        transform
        transition-transform
        duration-300
        lg:hidden

        ${menuOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      <div className="flex items-center justify-between border-b px-6 py-4">
        <h2 className="text-2xl font-bold text-blue-600">NorthPeak</h2>

        <button onClick={closeMenu} className="text-3xl">
          ×
        </button>
      </div>

      <ul className="mt-5">
        {navigation.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              onClick={closeMenu}
              className="
                block
                px-6
                py-4
                hover:bg-gray-100
                hover:text-blue-600
              "
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>

      {/* <div className="p-6">
        <Button
          href="#contact"
          onClick={closeMenu}
          className="block text-center w-full"
        >
          Get Started
        </Button>
      </div> */}
    </aside>
  );
};

export default MobileMenu;
