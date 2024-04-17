import * as React from "react";
import GjsEditor, {
  AssetsProvider,
  Canvas,
  ModalProvider,
} from "@grapesjs/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { MAIN_BORDER_COLOR } from "./components/common";
import CustomModal from "./components/CustomModal";
import CustomAssetManager from "./components/CustomAssetManager";
import Topbar from "./components/Topbar";
import RightSidebar from "./components/RightSidebar";
import { ShowJSON } from "./commands/ShowJSON";
import "./style.css";
import ProgressBarPlugin from "./blockComponents/ProgressBarPlugin";
import ButtonPlugin from "./blockComponents/ButtonPlugin";
import InputPlugin from "./blockComponents/InputPlugin";
import gjsForms from "grapesjs-plugin-forms";
import customCodePlugin from "grapesjs-custom-code";
import parserPostCSS from "grapesjs-parser-postcss";
import componentCodeEditor from "grapesjs-component-code-editor";
import "grapesjs/dist/css/grapes.min.css";
import saveComponent from "grapesjs-user-blocks";
import projectManager from "grapesjs-project-manager";
import indexeddb from "grapesjs-indexeddb";

import { useEditor } from "@grapesjs/react";
import {
  mdiArrowULeftTop,
  mdiArrowURightTop,
  mdiBorderRadius,
  mdiFullscreen,
  mdiXml,
  mdiCodeJson,
} from "@mdi/js";
import Icon from "@mdi/react";

const theme = createTheme({
  palette: {
    mode: "dark",
  },
});

const gjsOptions = {
  height: "100vh",
  fromElement: true,
  pageManager: true,
  storageManager: {
    type: "local", // Storage type. Available: local | remote
    autosave: true, // Store data automatically
    autoload: true, // Autoload stored data on init
    stepsBeforeSave: 1, // If autosave is enabled, indicates how many changes are necessary before the store method is triggered
    storeComponents: true,
    storeStyles: true,
    storeHtml: true,
    storeCss: true,
    options: {
      local: { key: "gjsProject-localhost:5173" },
    },
  },
  deviceManager: {
    devices: [
      {
        id: "mobilePortrait",
        name: "Mobile portrait",
        width: "320px",
        widthMedia: "575px",
      },
    ],
  },
  undoManager: {
    trackSelection: false,
  },
  selectorManager: {
    componentFirst: true,
  },
  projectData: null/* {
    assets: [
      "https://via.placeholder.com/350x250/78c5d6/fff",
      "https://via.placeholder.com/350x250/459ba8/fff",
      "https://via.placeholder.com/350x250/79c267/fff",
      "https://via.placeholder.com/350x250/c5d647/fff",
      "https://via.placeholder.com/350x250/f28c33/fff",
    ],
    pages: [
      {
        name: "Home page",
        component: "<h1>IndiaMART SDUI</h1>",
      },
    ],

    [customCodePlugin]: {
      blockCustomCode: { label: "Custom Code", category: "Extra" },
    },
  }, */
};

export default function App() {
  const onEditor = (editor) => {
    console.log("Editor loaded");

    window.editor = editor;
  };

  return (
    <ThemeProvider theme={theme}>
      <GjsEditor
        className="gjs-custom-editor text-white bg-slate-900"
        grapesjs="https://unpkg.com/grapesjs"
        grapesjsCss="https://unpkg.com/grapesjs/dist/css/grapes.min.css"
        options={gjsOptions}
        plugins={[
          {
            id: "gjs-blocks-basic",
            src: "https://unpkg.com/grapesjs-blocks-basic",
          },
          gjsForms,
          customCodePlugin,
          parserPostCSS,
          projectManager,
          indexeddb,

          //you can edit the code of any componet ()
          // componentCodeEditor,

          // this plugin saves the code as componet to be reused later
          // saveComponent,
        ]}
        onEditor={onEditor}
      >
        <div className={`flex h-full border-t ${MAIN_BORDER_COLOR}`}>
          <div className="gjs-column-m flex flex-col flex-grow">
            <Topbar className="min-h-[48px]" />
            <Canvas className="flex-grow gjs-custom-editor-canvas" />
          </div>
          <RightSidebar
            className={`gjs-column-r w-[300px] border-l ${MAIN_BORDER_COLOR}`}
          />
        </div>
        <ModalProvider>
          {({ open, title, content, close }) => (
            <CustomModal
              open={open}
              title={title}
              children={content}
              close={close}
            />
          )}
        </ModalProvider>
        <AssetsProvider>
          {({ assets, select, close, Container }) => (
            <Container>
              <CustomAssetManager
                assets={assets}
                select={select}
                close={close}
              />
            </Container>
          )}
        </AssetsProvider>
      </GjsEditor>
    </ThemeProvider>
  );
}
