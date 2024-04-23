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
import ProgressBarPlugin from "./blockComponents/ProgressBarPlugin";
import ButtonPlugin from "./blockComponents/ButtonPlugin";
import InputPlugin from "./blockComponents/InputPlugin";
import gjsForms from "grapesjs-plugin-forms";
import customCodePlugin from "grapesjs-custom-code";
import parserPostCSS from "grapesjs-parser-postcss";
import componentCodeEditor from "grapesjs-component-code-editor";
import "grapesjs/dist/css/grapes.min.css";
import saveComponent from "grapesjs-user-blocks";
import indexeddb from "grapesjs-indexeddb";


import projectManager from 'grapesjs-project-manager';
import 'grapesjs/dist/css/grapes.min.css';
import 'grapesjs-project-manager/dist/grapesjs-project-manager.min.css';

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
import Button from "./blockComponents/Button";
import { gjsOptions } from "./utils/gjsOptions";
import { addBorderProp, addButtonComponentType, addHamburgerComponentType } from "./blockComponents/EditorComponents";

const theme = createTheme({
  palette: {
    mode: "dark",
  },
});



export default function App() {
  const onEditor = (editor) => {
    console.log("Editor loaded");

    window.editor = editor;

    addHamburgerComponentType(editor)
    addButtonComponentType(editor)
    addBorderProp(editor)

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
