const Backdrop = ({ closeMenu }) => {
  return (
    <div
      onClick={closeMenu}
      className="
        fixed
        inset-0
        bg-black/40
        z-40
        lg:hidden
      "
    />
  );
};

export default Backdrop;
