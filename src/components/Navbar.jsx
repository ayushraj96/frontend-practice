const Navbar = () => {
  return (
    <div
      className="flex justify-between mt-0 font-bold  border-b border-b-4  
    "
    >
      <h1 className="font-extrabold text-3xl mb-2 mt-0 translate-x-42">
        Frontend Practice
      </h1>
      <ul className="flex gap-6 font-bold text-[18px] -translate-x-42 ">
        <li className="transition-opacity hover:underline hover:underline-black">
          Home
        </li>
        <li className="transition-opacity hover:underline hover:underline-black">
          Project
        </li>
        <li className="transition-opacity hover:underline hover:underline-black">
          FAQ
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
