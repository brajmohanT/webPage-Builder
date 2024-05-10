import ProgressBar from "./ProgressBar";

// src/components/EditorComponents.js
export const addExtraTraitsForButtonComponent = (editor) => {
  editor.Components.addType("button", {
    // isComponent: (el) => el.tagName === "button",
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      if (el && el.classList) {
        return el.classList.contains("button");
      }
      return false;
    },
    extend: "button",
    model: {
      defaults: {
        type: "button",
        // tagName: "button",
        traits: [
          ...editor.Components.getType("button").model.prototype.defaults
            .traits,
          {
            type: "text",
            name: "id",
          },
          {
            type: "text",
            name: "eventName",
            label: "Event Name",
          },
          {
            type: "text",
            name: "eventType",
            label: "Event Type",
          },
          {
            type: "text",
            name: "eventName2",
            label: "Event Name2",
          },
          {
            type: "text",
            name: "eventType2",
            label: "Event Type2",
          },
          {
            type: "text",
            name: "deeplinkName",
            label: "Deeplink Name",
          },
          {
            type: "text",
            name: "deeplinkType",
            label: "Deeplink Type",
          },
          /* {
            type: "text",
            name: "text",
            label: "Button Text",
            changeProp: 1,
          }, */
        ],
        attributes: { type: "button" },
      },
    },
    extendView: "button",
  });
};

export const addExtraTraitsForInputComponent = (editor) => {
  editor.Components.addType("input", {
    // isComponent: (el) => el.tagName === "button",
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      if (el && el.classList) {
        return el.classList.contains("input");
      }
      return false;
    },
    extend: "input",
    model: {
      defaults: {
        type: "input",
        // tagName: "button",
        traits: [
          ...editor.Components.getType("input").model.prototype.defaults.traits,
          {
            type: "text",
            name: "id",
            label: "ID",
          },
          {
            type: "text",
            name: "eventType",
            label: "action event type",
          },
          {
            type: "text",
            name: "eventName",
            label: "action event name",
          },
        ],
        attributes: { type: "text" },
      },
    },
    extendView: "input",
  });
};

// Add the custom type
export const addSolidBlock = (editor) => {
  editor.Components.addType("solidblock", {
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      if (el && el.classList) {
        return el.classList.contains("solidblock");
      }
      return false;
    },
    model: {
      defaults: {
        styles: `.solidblock {
          width: 30px;
          height: 20px;
          background-color: #333;
          color: white;
          padding: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
        }`,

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
    },
  });
};

export const addBorderProp = (editor) => {
  const sm = editor.StyleManager;
  //   console.log("styleManger sections", sm.getSectors());

  //   console.log(
  //     "propertyoes",
  //     sm.getProperty("decorations", "border")
  //   );
  //   console.log("builtIn", JSON.stringify(sm.getBuiltIn("border")));

  /*  sm.addBuiltIn("border", {
    property: "border",
    type: "composite",
    id: "border",
    properties: [
      {
        property: "border-width",
        type: "composite",
        
        id: "border-width-sub",
        properties: [
          {
            type: "number",
            default: "0",
            units: ["px", "em", "rem", "vh", "vw"],
            property: "border-top-width",
            name: "Top",
            label: "Top",
          },
          {
            type: "number",
            default: "0",
            units: ["px", "em", "rem", "vh", "vw"],
            property: "border-right-width",
            name: "Right",
            label: "Right",
          },
          {
            type: "number",
            default: "0",
            units: ["px", "em", "rem", "vh", "vw"],
            property: "border-bottom-width",
            name: "Bottom",
            label: "Bottom",
          },
          {
            type: "number",
            default: "0",
            units: ["px", "em", "rem", "vh", "vw"],
            property: "border-left-width",
            name: "Left",
            label: "Left",
          },
        ],
      },
      {
        property: "border-style",
        type: "select",
        default: "solid",
        options: [
          {
            id: "none",
          },
          {
            id: "solid",
          },
          {
            id: "dotted",
          },
          {
            id: "dashed",
          },
          {
            id: "double",
          },
          {
            id: "groove",
          },
          {
            id: "ridge",
          },
          {
            id: "inset",
          },
          {
            id: "outset",
          },
        ],
        id: "border-style-sub",
      },
      {
        property: "border-color",
        type: "color",
        default: "black",
        full: true,
        id: "border-color-sub",
      },
    ],
  });  */

  // Add new property to the sector
  sm.addProperty("decorations", {
    type: "composite",
    property: "border-width",
    label: "Border Width",
    properties: [
      {
        type: "number",
        units: ["px"],
        default: "0",
        property: "border-top-width",
        name: "Top",
        label: "Top",
      },
      {
        type: "number",
        units: ["px"],
        default: "0",
        property: "border-right-width",
        name: "Right",
        label: "Right",
      },
      {
        type: "number",
        units: ["px"],
        default: "0",
        property: "border-bottom-width",
        name: "Bottom",
        label: "Bottom",
      },
      {
        type: "number",
        units: ["px"],
        default: "0",
        property: "border-left-width",
        name: "Left",
        label: "Left",
      },
    ],
  });
};

function consolea(params) {
  console.log("el.goig inside");
}

export const SOIProgressBar = (editor) => {
  editor.Components.addType("soiprogressbar", {
    model: {
      defaults: {
        attributes: { class: "soiprogressbar" },
        styles: `.progress-container {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          width: 70%;
        }
        
        .progress-bar {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .progress-step {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: #ccc;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #fff;
          font-weight: bold;
        }
        
        .progress-step.completed {
          background-color: #4CAF50;
        }
        
        .progress-step.current {
          background-color: #2196F3;
        }
        
        .progress-line {
          height: 4px;
          flex-grow: 1;
          background-color: #ccc;
          margin: 0 3px;
          width: 15px;
        }
        
        .progress-line.completed {
          background-color: #4CAF50;
        }
        
        .step-number {
          font-size: 16px;
        }
        
        .step-label {
          margin-top: 10px;
          font-size: 16px;
          font-weight: bold;
        }`,

        traits: [
          {
            type: "select",
            name: "currentScreen",
            label: "Current Screen",
            options: [
              { id: 1, label: "1" },
              { id: 2, label: "2" },
              { id: 3, label: "3" },
              { id: 4, label: "4" },
            ],
          },
        ],
      },
    },

    isComponent: (el) => {
      // console.log("el.classList", el);
      // Check if the element is a valid DOM element
      if (el && el.classList) {
        // console.log("el.classList", el.classList);
        return el.classList.contains("soiprogressbar");
      }
      return false;
    },
  });
};

export const addHorizontalList = (editor) => {
  editor.Components.addType("hlist", {
    model: {
      defaults: {
        droppable: true,
        resizable: true,
        attributes: { class: "hlist", type: "hlist" },

        styles: `.hlist {
          width:80%;
          height:30px;
          display: flex;
          
        }`,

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

      isComponent: (el) => {
        // Check if the element is a valid DOM element
        // console.log("ed", el.classList);
        if (el && el.classList) {
          return el.classList.contains("hlist");
        }
        return false;
      },
    },
  });
};

export const addSOIRadioBtnConatiner = (editor) => {
  editor.Components.addType("soiradiobtncontainer", {
    model: {
      defaults: {
        droppable: true,
        resizable: true,
        attributes: {
          class: "soiradiobtncontainer",
          type: "soiradiobtncontainer",
        },

        styles: `.soiradiobtncontainer {
          width:80%;
          height:80px;
          display: flex;
          flex-direction: column;
          
        }`,

        traits: [
          {
            type: "text",
            name: "id",
            label: "ID",
          },
          {
            type: "text",
            name: "eventType",
            label: "action event type",
          },
          {
            type: "text",
            name: "eventName",
            label: "action event name",
          },
          {
            type: "text",
            name: "label",
            label: "Label",
          },
        ],
      },

      isComponent: (el) => {
        // Check if the element is a valid DOM element
        // console.log("ed", el.classList);
        if (el && el.classList) {
          return el.classList.contains("soiradiobtncontainer");
        }
        return false;
      },
    },
  });
};

export const addRadiobtn = (editor) => {
  editor.Components.addType("radioBtn", {
    model: {
      defaults: {
        attributes: { class: "radioBtn", type: "radioBtn" },

        styles: `
.option {
    display: flex;
    align-items: center;
}

input[type="radio"] {
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    width: 20px;
    height: 20px;
    border: 2px solid #ccc;
    border-radius: 50%;
    outline: none;
    margin-right: 10px;
    position: relative;
}

input[type="radio"]:checked::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 10px;
    height: 10px;
    background-color: #000;
    border-radius: 50%;
}

label {
    cursor: pointer;
}`,
        traits: [
          {
            type: "text",
            name: "firstText",
            label: "First Text",
          },
          {
            type: "text",
            name: "secondText",
            label: "Second Text",
          },
          {
            type: "text",
            name: "type",
            label: "Type",
          },
        ],
      },

      isComponent: (el) => {
        // Check if the element is a valid DOM element
        // console.log("ed", el.classList);
        if (el && el.classList) {
          return el.classList.contains("radioBtn");
        }
        return false;
      },
    },
  });
};


export const addIMInput = (editor) => {
  editor.Components.addType("iminput", {
    model: {
      defaults: {
        droppable: true,
        resizable: true,
        attributes: { class: "iminput", type: "iminput" },

        styles: `.underlined-input {
  border: none;
  border-bottom: 2px solid teal;
  font-size: 16px;
  padding: 5px;
  outline: none;
}`,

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

      isComponent: (el) => {
        // Check if the element is a valid DOM element
        // console.log("ed", el.classList);
        if (el && el.classList) {
          return el.classList.contains("iminput");
        }
        return false;
      },
    },
  });
};
