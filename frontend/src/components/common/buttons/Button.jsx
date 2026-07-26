const Button = ({
  children,
  href,
  type = "button",
  onClick,
  className = "",
  ariaLabel,
}) => {
  const baseClasses = `
    rounded-lg
    bg-blue-600
    px-5
    py-2
    max-[512px]:px-3
    max-[512px]:py-2
    font-medium
    text-white
    transition
    duration-300
    hover:bg-blue-700
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
    focus:ring-offset-2
    ${className}
  `;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={baseClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      {children}
    </button>
  );
};

export default Button;
