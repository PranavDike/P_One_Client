const Navbar = () => {
  return (
    <nav className="flex flex-col gap-3 bg-blue-500 text-white font-semibold uppercase">
      <ul className="flex justify-end mx-5 gap-4">
        <li>messages</li>
        <li>profile</li>
      </ul>
    </nav>
  );
};
export default Navbar;
