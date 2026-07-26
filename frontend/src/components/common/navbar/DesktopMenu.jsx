import navigation from "../../../constants/navigation";

const DesktopMenu = () => {
  return (
    <ul className="hidden items-center gap-8 lg:flex">
      {navigation.map((item) => (
        <li key={item.id}>
          <a
            href={item.href}
            aria-label={item.title}
            className="
              font-medium
              text-gray-700
              transition
              duration-300
              hover:text-blue-600
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
              focus:ring-offset-2
              rounded
            "
          >
            {item.title}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default DesktopMenu;