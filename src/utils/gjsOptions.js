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
        id: "soiprogressbar",
        label: "SOI Progress Bar",
        category: "Custom",
        type: "soiprogressbar",
        class: "soiprogressbar",
        media: `<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="rgb(212 212 216)"><path d="M153.33-400q-33 0-56.5-23.5T73.33-480q0-33 23.5-56.5t56.5-23.5q33 0 56.5 23.5t23.5 56.5q0 33-23.5 56.5t-56.5 23.5Zm0-48.67q13.26 0 22.3-9.04 9.04-9.03 9.04-22.29t-9.04-22.29q-9.04-9.04-22.3-9.04-13.25 0-22.29 9.04Q122-493.26 122-480t9.04 22.29q9.04 9.04 22.29 9.04Zm218 48.67q-33 0-56.5-23.5t-23.5-56.5q0-33 23.5-56.5t56.5-23.5q33 0 56.5 23.5t23.5 56.5q0 33-23.5 56.5t-56.5 23.5Zm0-48.67q13.26 0 22.3-9.04 9.04-9.03 9.04-22.29t-9.04-22.29q-9.04-9.04-22.3-9.04-13.25 0-22.29 9.04Q340-493.26 340-480t9.04 22.29q9.04 9.04 22.29 9.04ZM588.67-400q-33 0-56.5-23.5t-23.5-56.5q0-33 23.5-56.5t56.5-23.5q33 0 56.5 23.5t23.5 56.5q0 33-23.5 56.5t-56.5 23.5Zm0-48.67q13.25 0 22.29-9.04Q620-466.74 620-480t-9.04-22.29q-9.04-9.04-22.29-9.04-13.26 0-22.3 9.04-9.04 9.03-9.04 22.29t9.04 22.29q9.04 9.04 22.3 9.04Zm218 48.67q-33 0-56.5-23.5t-23.5-56.5q0-33 23.5-56.5t56.5-23.5q33 0 56.5 23.5t23.5 56.5q0 33-23.5 56.5t-56.5 23.5Z"/></svg>`,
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
        media: `<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" ><path d="M146.67-226.67h178v-506.66h-178v506.66Zm244.66 0h177.34v-506.66H391.33v506.66Zm244 0h178v-506.66h-178v506.66ZM146.67-160q-27 0-46.84-19.83Q80-199.67 80-226.67v-506.66q0-27 19.83-46.84Q119.67-800 146.67-800h666.66q27 0 46.84 19.83Q880-760.33 880-733.33v506.66q0 27-19.83 46.84Q840.33-160 813.33-160H146.67Z"/></svg>`,

        // content: `<div class="hlist"></div>`,
        content: {
          type: "hlist",
        },
      },

      {
        id: "IMInput",
        label: "IM Input",
        category: "Custom",
        media: `<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" ><path d="M106.67-120q-27 0-46.84-19.83Q40-159.67 40-186.67v-546.66q0-27 19.83-46.84Q79.67-800 106.67-800h746.66q27 0 46.84 19.83Q920-760.33 920-733.33v546.66q0 27-19.83 46.84Q880.33-120 853.33-120H106.67Zm0-66.67h746.66v-546.66H106.67v546.66Zm200-81.33h346.66v-56H306.67v56ZM188-404.67h84.67v-84H188v84Zm166.67 0h84.66v-84h-84.66v84Zm166 0h84.66v-84h-84.66v84Zm166.66 0H772v-84h-84.67v84ZM188-569.33h84.67v-83.34H188v83.34Zm166.67 0h84.66v-83.34h-84.66v83.34Zm166 0h84.66v-83.34h-84.66v83.34Zm166.66 0H772v-83.34h-84.67v83.34ZM106.67-186.67v-546.66 546.66Z"/></svg>`,

        content: `<input type="IMInput" class="IMInput" placeholder="Enter text here" >`,
      },

      {
        id: "soiradiobtncontainer",
        label: "SOI Radio Btn Container",
        category: "Custom",
        media: `<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" ><path d="M186.67-120q-27 0-46.84-19.83Q120-159.67 120-186.67v-586.66q0-27 19.83-46.84Q159.67-840 186.67-840h586.66q27 0 46.84 19.83Q840-800.33 840-773.33v586.66q0 27-19.83 46.84Q800.33-120 773.33-120H186.67Zm0-66.67h586.66v-586.66H186.67v586.66Z"/></svg>`,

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
        media: `<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" ><path d="M80-326.67v-66.66h66.67v66.66H80ZM80-490v-66.67h66.67V-490H80Zm0-163.33V-720h66.67v66.67H80Zm156.67 326.66v-66.66h160.66v66.66H236.67Zm0-163.33v-66.67h534V-490h-534Zm0-163.33V-720h534v66.67h-534ZM640-160 473.33-328.67 521-376.33l119.67 121 232-232L920-440 640-160Z"/></svg>`,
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
        media: `<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" ><path d="m40-120 440-760 440 760H40Zm115.33-66.67h649.34L480-746.67l-324.67 560ZM482.78-238q14.22 0 23.72-9.62 9.5-9.61 9.5-23.83 0-14.22-9.62-23.72-9.61-9.5-23.83-9.5-14.22 0-23.72 9.62-9.5 9.62-9.5 23.83 0 14.22 9.62 23.72 9.62 9.5 23.83 9.5Zm-33.45-114H516v-216h-66.67v216ZM480-466.67Z"/></svg>`,
        content: ` <div class="boxwithimage">
    Do you want to continue without adding photos of products?
  </div>`,
      },

      {
        id: "IMCheckBox",
        label: "Check Box",
        category: "Custom",
        type: "IMCheckBox",
        class: "IMCheckBox",
        media: `<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" ><path d="m420.67-318 286.66-286.67L660-652 420.67-412.67 303.33-530 256-482.67 420.67-318Zm-234 198q-27 0-46.84-19.83Q120-159.67 120-186.67v-586.66q0-27 19.83-46.84Q159.67-840 186.67-840h586.66q27 0 46.84 19.83Q840-800.33 840-773.33v586.66q0 27-19.83 46.84Q800.33-120 773.33-120H186.67Zm0-66.67h586.66v-586.66H186.67v586.66Zm0-586.66v586.66-586.66Z"/></svg>`,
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
        media: `<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" ><path d="M280-213.33q-27 0-46.83-19.84Q213.33-253 213.33-280v-533.33q0-27 19.84-46.84Q253-880 280-880h533.33q27 0 46.84 19.83Q880-840.33 880-813.33V-280q0 27-19.83 46.83-19.84 19.84-46.84 19.84H280Zm0-66.67h533.33v-360H520v-173.33H280V-280ZM146.67-80q-27 0-46.84-19.83Q80-119.67 80-146.67v-600h66.67v600h600V-80h-600ZM280-813.33V-280v-533.33Z"/></svg>`,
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

      {
        id: "header",
        label: "Header",
        category: "Custom",
        type: "header",
        class: "header",
        media: `<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" ><path d="M233.33-575.33h360v-100h-360v100ZM186.67-120q-27 0-46.84-19.83Q120-159.67 120-186.67v-586.66q0-27 19.83-46.84Q159.67-840 186.67-840h586.66q27 0 46.84 19.83Q840-800.33 840-773.33v586.66q0 27-19.83 46.84Q800.33-120 773.33-120H186.67Zm0-66.67h586.66v-586.66H186.67v586.66Zm0-586.66v586.66-586.66Z"/></svg>`,
        content: ` <header class="header">Sell on IndiaMART for Free</header>`,
      },

      {
        id: "imchips",
        label: "Chips",
        category: "Custom",
        type: "imchips",
        class: "imchips",
        media: `<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px"><path d="M164-560q14-103 91.5-171.5T440-800q59 0 110.5 22.5T640-716v-84h80v240H480v-80h120q-29-36-69.5-58T440-720q-72 0-127 45.5T244-560h-80Zm620 440L608-296q-36 27-78.5 41.5T440-240q-59 0-110.5-22.5T240-324v84h-80v-240h240v80H280q29 36 69.5 58t90.5 22q72 0 127-45.5T636-480h80q-5 36-18 67.5T664-352l176 176-56 56Z"/></svg>`,
        content: `<div class="imchips">
    <div class="box">chip 1</div>
    <div class="box">chip 2</div>
    <div class="box">chip 3</div>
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
