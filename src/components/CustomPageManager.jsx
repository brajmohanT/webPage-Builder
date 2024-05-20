import * as React from "react";
import { BTN_CLS, MAIN_BORDER_COLOR, HOVER_BG_ZINC_800, BG_ZINC_700,MAIN_TXT_COLOR,HOVER_TEXT_PURPLE_600, HOVER_TEXT_RED_600,cx } from "./common";
import Icon from "@mdi/react";
import { mdiDelete, mdiCheckCircle, mdiCloseCircle } from "@mdi/js";

export default function CustomPageManager({ pages, selected, add, select, remove }) {
  const [isAddingNewPage, setIsAddingNewPage] = React.useState(false);
  const [newPageName, setNewPageName] = React.useState("");

  const addNewPage = () => {
    setIsAddingNewPage(true);
  };

  const handleNewPageNameChange = (event) => {
    setNewPageName(event.target.value);
  };

  const handleAddPage = () => {
    if (newPageName.trim() !== "") {
      add({ name: newPageName, component: `<h1>Page content</h1>` });
      setNewPageName("");
      setIsAddingNewPage(false);
    }
  };

  const handleCancelAddPage = () => {
    setNewPageName("");
    setIsAddingNewPage(false);
  };

  return (
    <div className="gjs-custom-page-manager">
      <div className="p-2 ">
        {isAddingNewPage ? (
          <div className="flex items-center">
            <input
              type="text"
              value={newPageName}
              onChange={handleNewPageNameChange}
              placeholder="Enter page name"
              className={`flex-grow border ${MAIN_BORDER_COLOR} rounded-l-md px-2 py-1 ${BG_ZINC_700}`}
            />
            <button
              type="button"
              className={`ml-2 ${HOVER_TEXT_PURPLE_600} ${MAIN_TXT_COLOR}` }
              onClick={handleAddPage}
            >
              <Icon path={mdiCheckCircle} size={0.8} />
            </button>
            <button
              type="button"
              className={`ml-2 ${HOVER_TEXT_RED_600} ${MAIN_TXT_COLOR}` }
              onClick={handleCancelAddPage}
            >
              <Icon path={mdiCloseCircle} size={0.8} />
            </button>
          </div>
        ) : (
          <button type="button" className={BTN_CLS} onClick={addNewPage}>
            Add New Page
          </button>
        )}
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
          <button type="button" className="flex-grow text-sm text-left" onClick={() => select(page)}>
            {page.getName() || "Untitled page"}
          </button>
          {selected !== page && (
            <button type="button" onClick={() => remove(page)}>
              <Icon size={0.7} path={mdiDelete} className={`${HOVER_TEXT_RED_600}`} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}