import React from "react";

const SettingsDropdown = ({ isOpen, onFirstItemClick }) => {
  console.log("is open ", isOpen);
  if (!isOpen) return null;

  return (
    <div
      className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none"
      role="menu"
      aria-orientation="vertical"
      aria-labelledby="options-menu"
    >
      <div className="py-1" role="none">
        <button
          onClick={onFirstItemClick}
          className="text-gray-700 block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
          role="menuitem"
        >
          Account settings
        </button>
        <a
          href="#"
          className="text-gray-700 block px-4 py-2 text-sm hover:bg-gray-100"
          role="menuitem"
        >
          Support
        </a>
        <a
          href="#"
          className="text-gray-700 block px-4 py-2 text-sm hover:bg-gray-100"
          role="menuitem"
        >
          License
        </a>
        <form method="POST" action="#" role="none">
          <button
            type="submit"
            className="text-gray-700 block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
            role="menuitem"
          >
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
};

export default SettingsDropdown;
