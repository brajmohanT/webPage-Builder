import * as React from "react";
import { BTN_CLS, MAIN_BORDER_COLOR,HOVER_BG_ZINC_800,BG_ZINC_700, cx } from "./common";
import Icon from "@mdi/react";
import { mdiDelete } from "@mdi/js";

export default function CustomPageManager({
  pages,
  selected,
  add,
  select,
  remove,
}) {
  const addNewPage = () => {
    const nextIndex = pages.length + 1;
    add({
      name: `New page ${nextIndex}`,
      component: `<h1>Page content ${nextIndex}</h1>`,
    });
  };

  return (
    <div className="gjs-custom-page-manager">
      <div className="p-2 ">
        <button type="button" className={BTN_CLS} onClick={addNewPage}>
          Add New Page
        </button>
      </div>
      {pages.map((page, index) => (
        <div
          key={page.getId()}
          className={cx(
            `flex items-center py-1 px-4 border-b `,
            index === 0 && "border-t",
            MAIN_BORDER_COLOR,
            HOVER_BG_ZINC_800,
            selected === page && BG_ZINC_700
          )}
        >
          <button
            type="button"
            className="flex-grow text-sm text-left"
            onClick={() => select(page)}
          >
            {page.getName() || "Untitled page"}
          </button>
          {selected !== page && (
            <button type="button" onClick={() => remove(page)}>
              <Icon size={0.7} path={mdiDelete} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
