import React, { useEffect, useState } from "react";
import { useEditor } from "@grapesjs/react";
import {
  mdiArrowULeftTop,
  mdiArrowURightTop,
  mdiBorderRadius,
  mdiFullscreen,
  mdiXml,
  mdiCodeJson,
  mdiTransfer,
  mdiTrayArrowUp,
  mdiToolboxOutline
} from "@mdi/js";
import Icon from "@mdi/react";
import { BTN_CLS, MAIN_BORDER_COLOR, TEXT_XS, TEXT_S, cx } from "./common";
import { addStylestoJSON } from "../utils/parsers/injectCss";
import {
  flattenAttributes,
  prepareJSONBodyForWriteAPI,
} from "../utils/parsers/formateJson";
import { fetchData, postData } from "../utils/APIs";
import { ToastContainer, toast } from "react-toastify";
import FormModal from "../blockComponents/FormModal";
import SettingsDropdown from "../uiComponents/SettingsDropdown";

export default function TopbarButtons({ className }) {
  const editor = useEditor();
  const [, setUpdateCounter] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { UndoManager, Commands } = editor;

  const [selectedDMode, setSelectedDMode] = useState(
    editor.getModel().get("dmode") || "default"
  );

  const [open, setOpen] = useState(false);
  const pagesProps = [
    { index: 9, pageNumber: 1, pageName: "company" },
    { index: 9, pageNumber: 2, pageName: "product" },
    { index: 9, pageNumber: 3, pageName: "gst" },
    { index: 9, pageNumber: 4, pageName: "address" },
  ];

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleSubmit = (data) => {
    uploadJSON(JSON.stringify(editor.getComponents()), data);
    setOpen(false);
  };

  const changeJSON = (html) => {
    const jsonData = JSON.parse(html);
    const modifiedJSON = addStylestoJSON(jsonData, editor.getCss());
    const flattenedJSON = flattenAttributes(modifiedJSON);

    return JSON.stringify(flattenedJSON);
  };

  const uploadJSON = async (html, pagesData) => {
    const pageManager = editor.Pages;
    const uiObject = prepareJSONBodyForWriteAPI(
      pageManager.getAll(),
      editor,
      pagesData
    );

    if (!uiObject) {
      toast("Please enter page index");
      return;
    }

    const ApiResponse = await postData(uiObject);

    if (ApiResponse) {
      console.log("ApiResponse", ApiResponse);
      toast(ApiResponse.data.MESSAGE);
    } else {
      toast("Failed");
    }
  };

  const setDMode = (editor) => {
    const currentDMode = editor.getModel().get("dmode");
    const newDMode = currentDMode === "translate" ? "default" : "translate";
    editor.getModel().set("dmode", newDMode);
    setSelectedDMode(newDMode);
    editor.trigger("update");
  };

  Commands.add("show-json", {
    run(editor) {
      editor.Modal.setTitle("Components JSON")
        .setContent(changeJSON(JSON.stringify(editor.getComponents())))
        .open();
    },
  });

  Commands.add("set-dmode", {
    run: setDMode,
  });

  Commands.add("upload-json", {
    run() {
      handleOpen();
    },
  });
  
  Commands.add("open-settings", {
    run() {
      setIsDropdownOpen(!isDropdownOpen);
      console.log("IsdropDown open ", isDropdownOpen);
    },
  });

  const cmdButtons = [
    {
      id: "set-dmode",
      iconPath: mdiTransfer,
      label: "Set dmode",
      context: "set-dmode",
    },
    { id: "core:component-outline", iconPath: mdiBorderRadius },
    {
      id: "core:fullscreen",
      iconPath: mdiFullscreen,
      options: { target: "#root" },
    },
    { id: "core:open-code", iconPath: mdiXml },
    {
      id: "show-json",
      iconPath: mdiCodeJson,
      label: "JSON",
      context: "show-json",
    },
    {
      id: "core:undo",
      iconPath: mdiArrowULeftTop,
      disabled: () => !UndoManager.hasUndo(),
    },
    {
      id: "core:redo",
      iconPath: mdiArrowURightTop,
      disabled: () => !UndoManager.hasRedo(),
    },
    {
      id: "upload-json",
      iconPath: mdiTrayArrowUp,
      label: "API Call",
      context: "upload-json",
      title: "API Call",
    },
    {
      id: "open-settings",
      iconPath: mdiToolboxOutline,
      label: "Settings",
      context: "open-settings",
      title: "Open settings",
    },
  ];

  useEffect(() => {
    const cmdEvent = "run stop";
    const updateEvent = "update";
    const updateCounter = () => setUpdateCounter((value) => value + 1);
    const onCommand = (id) => {
      const button = cmdButtons.find((btn) => btn.id === id);
      if (button) {
        updateCounter();
      }
    };

    editor.on(cmdEvent, onCommand);
    editor.on(updateEvent, updateCounter);

    return () => {
      editor.off(cmdEvent, onCommand);
      editor.off(updateEvent, updateCounter);
    };
  }, []);

  return (
    <div className={cx("flex gap-4", className)}>
      {cmdButtons.map(({ id, iconPath, disabled, options = {} }) => (
        <button
          key={id}
          type="button"
          className={cx(
            MAIN_BORDER_COLOR,
            Commands.isActive(id) && "text-purple-400",
            disabled?.() && "opacity-50"
          )}
          onClick={() =>
            Commands.isActive(id)
              ? Commands.stop(id)
              : Commands.run(id, options)
          }
          disabled={disabled?.()}
        >
          {id !== "set-dmode" && <Icon path={iconPath} size={0.8} />}
          {id === "set-dmode" && (
            <span
              className={`ml-2 border rounded border-gray-300 p-0.5 pr-1 pl-1 w-24 capitalize text-center ${TEXT_S}`}
            >
              {selectedDMode}
            </span>
          )}
        </button>
      ))}
      <SettingsDropdown isOpen = {isDropdownOpen} onFirstItemClick={handleOpen}/>
      <FormModal
        open={open}
        handleClose={handleClose}
        handleSubmit={handleSubmit}
        pagesProps={pagesProps}
      />
    </div>
  );
}
