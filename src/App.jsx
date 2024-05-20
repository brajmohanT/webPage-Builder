import * as React from "react";
import GjsEditor, {
  AssetsProvider,
  Canvas,
  ModalProvider,
} from "@grapesjs/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { MAIN_BORDER_COLOR, EDITOR_BG } from "./components/common";
import CustomModal from "./components/CustomModal";
import CustomAssetManager from "./components/CustomAssetManager";
import Topbar from "./components/Topbar";
import RightSidebar from "./components/RightSidebar";
import "./style.css";
import gjsForms from "grapesjs-plugin-forms";
import parserPostCSS from "grapesjs-parser-postcss";
import "grapesjs/dist/css/grapes.min.css";
import saveComponent from "grapesjs-user-blocks";
import indexeddb from "grapesjs-indexeddb";
import gjsReact from "@grapesjs/react";
import gjsBasicBlocks from "grapesjs-blocks-basic";

import projectManager from "grapesjs-project-manager";

import { gjsOptions } from "./utils/gjsOptions";

import { ToastContainer, toast } from "react-toastify";
import grapesjs from "grapesjs";
import "react-toastify/dist/ReactToastify.css";

import {
  SOIProgressBar,
  addBorderProp,
  addBoxWithImage,
  addExtraTraitsForButtonComponent,
  addExtraTraitsForImageComponent,
  addExtraTraitsForInputComponent,
  addGSTOptions,
  addHorizontalList,
  addIMCheckBox,
  addIMInput,
  addIMSOIBox,
  addSOIRadioBtnConatiner,
  addSolidBlock,
} from "./blockComponents/EditorComponents";
import LeftSidebar from "./components/LeftSidebar";

const theme = createTheme({
  palette: {
    mode: "dark",
  },
});

export default function App() {
  const onEditor = (editor) => {
    window.editor = editor;

    addHorizontalList(editor);
    addSolidBlock(editor);
    SOIProgressBar(editor);
    addSOIRadioBtnConatiner(editor);
    addIMInput(editor);
    addGSTOptions(editor);
    addBoxWithImage(editor);
    addIMCheckBox(editor);
    addIMSOIBox(editor);

    addExtraTraitsForImageComponent(editor);
    addExtraTraitsForButtonComponent(editor);
    addExtraTraitsForInputComponent(editor);

    addBorderProp(editor);
  };

  return (
    <ThemeProvider theme={theme}>
      <GjsEditor
        className="gjs-custom-editor text-zinc-300 bg-zinc-900"
        grapesjs={grapesjs}
        // grapesjsCss="https://unpkg.com/grapesjs/dist/css/grapes.min.css"
        options={gjsOptions}
        plugins={[
          (editor) =>
            gjsBasicBlocks(editor, {
              blocks: ["column1", "text", "link", "image"],
              stylePrefix: "",
            }),
          (editor) =>
            gjsForms(editor, {
              blocks: ["input", "button", "checkbox", "radio"],
            }),
          (editor) => parserPostCSS(editor),
          (editor) => indexeddb(editor),
        ]}
        onEditor={onEditor}
      >
        <div className={`flex h-full border-t ${MAIN_BORDER_COLOR}  `}>
          <LeftSidebar
            className={`gjs-column-r w-[300px] border-r ${MAIN_BORDER_COLOR}`}
          />
          <div className="gjs-column-m flex flex-col flex-grow">
            <Topbar className={`min-h-[48px]  border-b ${MAIN_BORDER_COLOR}`} />
            <Canvas
              className={`flex-grow gjs-custom-editor-canvas bg-zinc-800 ${EDITOR_BG}`}
            />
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
