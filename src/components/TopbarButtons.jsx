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
  mdiToolboxOutline,
} from "@mdi/js";
import Icon from "@mdi/react";
import { BTN_CLS, MAIN_BORDER_COLOR, TEXT_XS, TEXT_S, cx } from "./common";
import { addStylestoJSON } from "../utils/parsers/injectCss";
import {
  flattenAttributes,
  prepareJSONBodyForWriteAPI,
} from "../utils/parsers/formateJson";
import { getScreenNamesWithIds, postData, saveScreenName } from "../utils/APIs";
import { ToastContainer, toast } from "react-toastify";
import PageOrderModal from "../blockComponents/PageOrderModal";
import SettingsDropdown from "../uiComponents/SettingsDropdown";

export default function TopbarButtons({ className }) {
  const editor = useEditor();
  const [, setUpdateCounter] = useState(0);
  const [isSettingsDropdownOpen, setIsSettingsDropdownOpen] = useState(false);
  const { UndoManager, Commands } = editor;

  const [selectedDMode, setSelectedDMode] = useState(
    editor.getModel().get("dmode") || "default"
  );

  const [uiObjectState, setUiObjectState] = useState({});
  const [screenNamesAndIds, setScreenNamesAndIds] = useState({});

  const pageOrder = [
    { pageNumber: 1, pageName: "company" },
    { pageNumber: 2, pageName: "product" },
    { pageNumber: 3, pageName: "gst" },
    { pageNumber: 4, pageName: "address" },
  ];
  const [pageOrderState, setPageOrderState] = useState(pageOrder);

  let headerText = "Sell on IndiaMart";

  const handlePageOrderFormSubmit = (pageOrder, headerText) => {
    setPageOrderState(pageOrder);
    setIsSettingsDropdownOpen(false);

    /*  const pageManager = editor.Pages;
    const uiObject = prepareJSONBodyForWriteAPI(
      pageManager.getAll(),
      editor,
      pageOrderState
    );
    setUiObjectState(uiObject); */
    // uploadJSON(pageOrder);
  };

  //apiParams is an object of params
  const handleAPIParamFormSubmit = (apiParams) => {
    callWriteApi(apiParams);
  };

  const handleScreenNameFormSubmit = async (apiParams) => {
    const ApiResponse = await saveScreenName(apiParams);

    if (ApiResponse) {
      console.log("ApiResponse", ApiResponse);
      toast(ApiResponse.data.MESSAGE);
    } else {
      toast("Failed");
    }
  };

  const getScreenNamesAndIdsFromAPI = async () => {
    const ApiResponse = await getScreenNamesWithIds();

    if (ApiResponse) {
      console.log("ApiResponse", ApiResponse);
      setScreenNamesAndIds(ApiResponse.data.RESPONSE.DATA);
      toast(ApiResponse.data.MESSAGE);
    } else {
      toast("getScreen Name API Failed");
    }
  };

  const changeJSON = (html) => {
    const jsonData = JSON.parse(html);
    const modifiedJSON = addStylestoJSON(jsonData, editor.getCss());
    const flattenedJSON = flattenAttributes(modifiedJSON);

    return JSON.stringify(flattenedJSON);
  };

  const uploadJSON = async (pageOrder) => {
    const pageManager = editor.Pages;
    const uiObject = prepareJSONBodyForWriteAPI(
      pageManager.getAll(),
      editor,
      pageOrder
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

  const callWriteApi = async (apiParams) => {
    const ApiResponse = await postData(apiParams);

    if (ApiResponse) {
      console.log("ApiResponse", ApiResponse);
      toast(ApiResponse.data.MESSAGE);
    } else {
      toast("Failed");
    }
  };

  const handleSettingsDropDownClick = () => {
    if (!isSettingsDropdownOpen) {
      const pageManager = editor.Pages;
      const uiObject = prepareJSONBodyForWriteAPI(
        pageManager.getAll(),
        editor,
        pageOrderState
      );
      setUiObjectState(uiObject);
      getScreenNamesAndIdsFromAPI();
    }

    setIsSettingsDropdownOpen(!isSettingsDropdownOpen);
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
      // handlePageOrderFormOpen();
    },
  });

  Commands.add("open-settings", {
    run() {
      handleSettingsDropDownClick();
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
      <SettingsDropdown
        isOpen={isSettingsDropdownOpen}
        handlePageOrderFormSubmit={handlePageOrderFormSubmit}
        handleAPIParamFormSubmit={handleAPIParamFormSubmit}
        pageOrderProp={pageOrder}
        headerText={headerText}
        uiObjectProp={uiObjectState}
        handleScreenNameFormSubmit={handleScreenNameFormSubmit}
        screenNameswithIds={screenNamesAndIds}
      />
    </div>
  );
}
