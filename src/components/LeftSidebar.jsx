import * as React from "react";
import {
  BlocksProvider,
  LayersProvider,
  PagesProvider,
  SelectorsProvider,
  StylesProvider,
  TraitsProvider,
} from "@grapesjs/react";
import {
  mdiBrush,
  mdiLayers,
  mdiViewGridPlus,
  mdiTextBoxMultiple,
  mdiCog,
} from "@mdi/js";
import Icon from "@mdi/react";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { useState } from "react";
import CustomBlockManager from "./CustomBlockManager";
import { MAIN_BORDER_COLOR,BG_ACCENT_COLOR_1_HEX, cx } from "./common";
import CustomPageManager from "./CustomPageManager";
import CustomLayerManager from "./CustomLayerManager";
import CustomSelectorManager from "./CustomSelectorManager";
import CustomStyleManager from "./CustomStyleManager";
import CustomTraitManager from "./CustomTraitManager";

const defaultTabProps = {
  className: "!min-w-0",
  sx: {
    textTransform: "none",
    color: "grey", // default color for the label text
    "&.Mui-selected": {
      color: `${BG_ACCENT_COLOR_1_HEX}`, // color for the label text when the tab is selected
    },
  },
};

export default function LeftSidebar({ className }) {
  const [selectedTab, setSelectedTab] = useState(0);

  return (
    <div className={cx("gjs-right-sidebar flex flex-col", className)}>
      <Tabs
        value={selectedTab}
        onChange={(_, v) => setSelectedTab(v)}
        variant="fullWidth"
        TabIndicatorProps={{
          style: {
            background: `${BG_ACCENT_COLOR_1_HEX}`,
          },
        }}
      >
        <Tab
          {...defaultTabProps}
          label={
            <div className="flex items-center">
              <Icon size={0.8} path={mdiLayers} />
              <span className="ml-2">Layers</span>
            </div>
          }
        />
        <Tab
          {...defaultTabProps}
          label={
            <div className="flex items-center">
              <Icon size={0.8} path={mdiViewGridPlus} />
              <span className="ml-2">Blocks</span>
            </div>
          }
        />
        <Tab
          {...defaultTabProps}
          label={
            <div className="flex items-center">
              <Icon size={0.8} path={mdiTextBoxMultiple} />
              <span className="ml-2">Pages</span>
            </div>
          }
        />
      </Tabs>
      <div
        className={cx("overflow-y-auto flex-grow border-t", MAIN_BORDER_COLOR)}
      >
        {selectedTab === 0 && (
          <LayersProvider>
            {(props) => <CustomLayerManager {...props} />}
          </LayersProvider>
        )}
        {selectedTab === 1 && (
          <BlocksProvider>
            {(props) => <CustomBlockManager {...props} />}
          </BlocksProvider>
        )}
        {selectedTab === 2 && (
          <PagesProvider>
            {(props) => <CustomPageManager {...props} />}
          </PagesProvider>
        )}
      </div>
    </div>
  );
}
