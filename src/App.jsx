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
import "./style.css";
import gjsForms from "grapesjs-plugin-forms";
import customCodePlugin from "grapesjs-custom-code";
import parserPostCSS from "grapesjs-parser-postcss";
import componentCodeEditor from "grapesjs-component-code-editor";
import "grapesjs/dist/css/grapes.min.css";
import saveComponent from "grapesjs-user-blocks";
import indexeddb from "grapesjs-indexeddb";
import gjsReact from "@grapesjs/react";

import projectManager from "grapesjs-project-manager";

import { gjsOptions } from "./utils/gjsOptions";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  SOIProgressBar,
  addBorderProp,
  addExtraTraitsForButtonComponent,
  addExtraTraitsForInputComponent,
  addHorizontalList,
  addIMInput,
  addRadiobtn,
  addSOIRadioBtnConatiner,
  addSolidBlock,
} from "./blockComponents/EditorComponents";
import ProgressBar from "./blockComponents/ProgressBar";

const theme = createTheme({
  palette: {
    mode: "dark",
  },
});

export default function App() {
  const onEditor = (editor) => {
    console.log("Editor loaded");

    window.editor = editor;

    addHorizontalList(editor);
    addSolidBlock(editor);
    SOIProgressBar(editor);
    addSOIRadioBtnConatiner(editor);
    addRadiobtn(editor);
    addIMInput(editor)

    addExtraTraitsForButtonComponent(editor);
    addExtraTraitsForInputComponent(editor);

    addBorderProp(editor);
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
            options: {
              stylePrefix: "", // no gjs- prefix
              // flexGrid: 1, // use flexbox instead of tables
            },
          },

          gjsForms,
          customCodePlugin,
          parserPostCSS,

          indexeddb,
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
      <ToastContainer />
    </ThemeProvider>
  );
}
