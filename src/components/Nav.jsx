import React, { useState } from "react";
import menuIcon from "../assets/images/menu-bar.png";

function Nav() {
  const [open, setOpen] = useState(false);

  const navItems = [
    "Home",
    "Order",
    "Food",
    "Restaurant",
    "Testimonials",
    "Contact Us",
  ];

  return (
    <nav className="w-full bg-[#ff7070] shadow-md sticky top-0 z-50">

      {/* MAIN NAV */}
      <div className="w-full flex items-center justify-between px-6 py-4">

        {/* NAV ITEMS — Desktop + Tablet */}
        <ul className="hidden md:flex items-center justify-center 
                       w-[80%] lg:w-[85%] xl:w-[92%] 2xl:w-[95%]
                       gap-10 lg:gap-14 xl:gap-20">
          {navItems.map((item) => (
            <li
              key={item}
              className="font-semibold text-black tracking-wide hover:text-white transition-all cursor-pointer text-lg"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* HAMBURGER ICON */}
        <button
          onClick={() => setOpen(!open)}
          className="block ml-auto md:block"
        >
          <img src={menuIcon} alt="menu-icon" className="h-7" />
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      <div
        className={`md:hidden bg-[#ff8080] w-full transition-all duration-300 overflow-hidden ${
          open ? "max-h-40 py-3" : "max-h-0"
        }`}
      >
        <ul className="flex flex-wrap justify-center gap-6">
          {navItems.map((item) => (
            <li
              key={item}
              className="font-medium text-black hover:text-white cursor-pointer"
              onClick={() => setOpen(false)}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Nav;
