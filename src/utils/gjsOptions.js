// src/utils/gjsOptions.js
import customCodePlugin from "grapesjs-custom-code";

export const gjsOptions = {
  height: "100vh",
  fromElement: true,
  storageManager: {
    type: "local",
    autosave: true,
    autoload: true,
    stepsBeforeSave: 1,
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
  blockManager: {
    custom: true,
    blocks: [
      {
        id: "solidblock",
        label: "Block",
        category: "Custom",
        content: `<div class="solidblock">Hello</div>`,
        traits: [
          {
            type: "select",
            name: "category",
            label: "Category",
            options: [
              { id: "food", label: "Food" },
              { id: "drinks", label: "Drinks" },
              { id: "desserts", label: "Desserts" },
            ],
          },
        ],
      },

      {
        id: "soiprogressbar",
        label: "SOI Progress Bar",
        category: "Custom",
        content: `
        <div class="soiprogressbar">
            <div class="progress-step completed">
            <span class="step-number">1</span>
            </div>
            <div class="progress-line completed"></div>
            <div class="progress-step current">
            <span class="step-number">2</span>
            </div>
            <div class="progress-line"></div>
            <div class="progress-step">
            <span class="step-number">3</span>
            </div>
        </div>
        `,
        traits: [
          {
            type: "select",
            name: "category",
            label: "Category",
            options: [
              { id: "food", label: "Food" },
              { id: "drinks", label: "Drinks" },
              { id: "desserts", label: "Desserts" },
            ],
          },
        ],
      },
    ],
  },

  pageManager: {
    pages: [
      {
        id: "page-1",
        name: "Page 1",
        component: '<div id="comp1">Page 1</div>',
        styles: "#comp1 { color: red }",
      },
      {
        id: "page-2",
        name: "Page 2",
        component: '<div id="comp2">Page 2</div>',
        styles: "#comp2 { color: green }",
      },
      {
        id: "page-3",
        name: "Page 3",
        component: '<div id="comp3">Page 3</div>',
        styles: "#comp3 { color: blue }",
      },
    ],
  },

  assetManager: {
    assets: [
      "https://via.placeholder.com/350x250/78c5d6/fff",
      "https://via.placeholder.com/350x250/459ba8/fff",
      "https://via.placeholder.com/350x250/79c267/fff",
      "https://via.placeholder.com/350x250/c5d647/fff",
      "https://via.placeholder.com/350x250/f28c33/fff",
    ],
  },
  projectData: null,
  //   blocksBasicOpts: { stylePrefix: 'ch-' },

  /*   styleManager: {
    sectors: [
      {
        name: 'First sector',
        properties: [],
        // id: 'first-sector', // Id generated from the name
        // open: true, // The sector is open by default
      }
    ],
  }, */
  /* [customCodePlugin]: {
    blockCustomCode: { label: "Custom Code", category: "Extra" },
  }, */
};
