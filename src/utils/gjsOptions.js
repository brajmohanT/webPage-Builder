import { mdiAbacus } from "@mdi/js";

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
        content: `<div class="solidblock"></div>`,
        media: `<svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="6" height="6" fill="currentColor" viewBox="0 0 24 24">
  <path fill-rule="evenodd" d="M7 2a2 2 0 0 0-2 2v1a1 1 0 0 0 0 2v1a1 1 0 0 0 0 2v1a1 1 0 1 0 0 2v1a1 1 0 1 0 0 2v1a1 1 0 1 0 0 2v1a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H7Zm3 8a3 3 0 1 1 6 0 3 3 0 0 1-6 0Zm-1 7a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3 1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1Z" clip-rule="evenodd"/>
</svg>
`,
      },

      {
        id: "soiprogressbar",
        label: "SOI Progress Bar",
        category: "Custom",
        type: "soiprogressbar",
        class: "soiprogressbar",
        content: `<div class="progress-container soiprogressbar">
        <div class="progress-bar">
          <div class="progress-step completed">
            <span class="step-number">1</span>
          </div>
          <div class="progress-line completed"></div>
          <div class="progress-step completed">
            <span class="step-number">2</span>
          </div>
          <div class="progress-line completed"></div>
          <div class="progress-step current">
            <span class="step-number">3</span>
          </div>
        </div>
        <div class="step-label">Add Products</div>
      </div>`,
      },

      {
        id: "hlist",
        label: "Horizontal List",
        category: "Custom",

        // content: `<div class="hlist"></div>`,
        content: {
          type: "hlist",
        },
      },

      {
        id: "IMInput",
        label: "IM Input",
        category: "Custom",

        content: `<input type="IMInput" class="IMInput" placeholder="Enter text here" >`,
      },

      {
        id: "soiradiobtncontainer",
        label: "SOI Radio Btn Conatiner",
        category: "Custom",

        // content: `<div class="hlist"></div>`,
        content: {
          type: "soiradiobtncontainer",
        },
      },

      {
        id: "imgstoption",
        label: "GST option",
        category: "Custom",
        type: "imgstoption",
        class: "imgstoption",
        content: `<div class="imgstoption">
  <span class="circle"></span>
  <span class="text">I don't have it</span>
</div>`,
      },

      {
        id: "boxwithimage",
        label: "Box With Image",
        category: "Custom",
        type: "boxwithimage",
        class: "boxwithimage",
        content: ` <div class="boxwithimage">
    Warning Text: Do you want to continue without adding photos of products?
  </div>`,
      },

      {
        id: "IMCheckBox",
        label: "Check Box",
        category: "Custom",
        type: "IMCheckBox",
        class: "IMCheckBox",
        content: ` <div class="option IMCheckBox" type = "IMCheckBox">
    <div class="checkbox"></div>
    <span class="text">I accept all the and</span>
  </div>`,
      },

      {
        id: "IMSOIBox",
        label: "Suggestive Tip",
        category: "Custom",
        type: "IMSOIBox",
        class: "IMSOIBox",
        content: ` <div class="IMSOIBox">
        <div class="note">Note: Avoid these mistakes</div>
        <div class="item">
          <span class="business-name">Samsung</span>
          <span class="cross">&#10060;</span>
          <span class="correct-name">-Samsung Mobile Store</span>
          <span class="tick">&#10003;</span>
        </div>
        <div class="item">
          <span class="business-name">Furniture</span>
          <span class="cross">&#10060;</span>
          <span class="correct-name">-Suresh Furnitures</span>
          <span class="tick">&#10003;</span>
        </div>
        <div class="item">
          <span class="business-name">Sunil Patel</span>
          <span class="cross">&#10060;</span>
          <span class="correct-name">-Sunil Patel Stores</span>
          <span class="tick">&#10003;</span>
        </div>
        <div class="note">Note: Please enter the name of your business as given in your GST Registration or Business PAN card.</div>
      </div>`,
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
    custom: true,
    assets: [
      {
        type: "image",
        src: "http://placehold.it/50x50/459ba8/fff/image2.jpg",
        height: 50,
        width: 50,
        name: "displayName",
      },

      {
        type: "image",
        src: "http://placehold.it/50x50/459ba8/fff/image2.jpg",
        height: 50,
        width: 50,
        name: "displayName",
      },

      {
        type: "image",
        src: "http://placehold.it/50x50/459ba8/fff/image2.jpg",
        height: 50,
        width: 50,
        name: "displayName",
      },

      {
        type: "image",
        src: "http://placehold.it/50x50/459ba8/fff/image2.jpg",
        height: 50,
        width: 50,
        name: "displayName",
      },

      {
        type: "image",
        src: "http://placehold.it/50x50/459ba8/fff/image2.jpg",
        height: 50,
        width: 50,
        name: "displayName",
      },
    ],
  },
  projectData: null,
};
