import React from "react";
import {
  MAIN_BG,
  EDITOR_BG,
  ROUND_BORDER_COLOR,
  HOVER_BG_ZINC_800,
  MAIN_TXT_COLOR,
  MAIN_BORDER_COLOR,
} from "../components/common";
import {
  mdiAccessPointMinus,
  mdiAccountCard,
  mdiFaceAgent,
  mdiLogout,
} from "@mdi/js";
import Icon from "@mdi/react";

const SettingsDropdown = ({ isOpen, onFirstItemClick }) => {
  console.log("is open ", isOpen);
  if (!isOpen) return null;

  return (
    <div
      className={`origin-top-right absolute right-40 top-12 z-10 w-48 rounded-md shadow-lg ${MAIN_BG} ${ROUND_BORDER_COLOR} ring-1 ring-zinc-300 ring-opacity-5 focus:outline-none`}
      role="menu"
      aria-orientation="vertical"
      aria-labelledby="options-menu"
    >
      <div className="py-0" role="none">
        <button
          onClick={onFirstItemClick}
          className={`${MAIN_TXT_COLOR} border ${MAIN_BORDER_COLOR} block w-full text-left px-4 py-1.5 text-sm ${HOVER_BG_ZINC_800} flex items-center space-x-2`}
          role="menuitem"
        >
          <Icon path={mdiAccountCard} size={0.7} />
          <span>Account settings</span>
        </button>
        <a
          href="#"
          className={`${MAIN_TXT_COLOR} border ${MAIN_BORDER_COLOR} block w-full text-left px-4 py-1.5 text-sm ${HOVER_BG_ZINC_800} flex items-center space-x-2`}
          role="menuitem"
        >
          <Icon path={mdiFaceAgent} size={0.7} />
          <span>Support</span>
        </a>
        <form method="POST" action="#" role="none">
          <button
            type="submit"
            className={`${MAIN_TXT_COLOR} border ${MAIN_BORDER_COLOR} block w-full text-left px-4 py-1.5 text-sm ${HOVER_BG_ZINC_800} flex items-center space-x-2`}
            role="menuitem"
          >
            <Icon path={mdiLogout} size={0.7} />
            <span>Logout</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default SettingsDropdown;
