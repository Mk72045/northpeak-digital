const QuickLink = ({ href = "#", ariaLabel, children }) => {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className="transition hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
    >
      {children}
    </a>
  );
};

export default QuickLink;
