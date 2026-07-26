const Button = ({ children, href = "#", onClick, className = "" }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`rounded-lg bg-blue-600 px-5 py-2 max-[512px]:py-2 max-[512px]:px-3 font-medium text-white transition duration-300 hover:bg-blue-700 ${className}`}
    >
      {children}
    </a>
  );
};

export default Button;
