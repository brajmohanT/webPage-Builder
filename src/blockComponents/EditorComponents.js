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
            name: "interactionEvent1",
            label: "1st Interaction Event Name",
          },
          {
            type: "text",
            name: "interactionEvent2",
            label: "2nd Interaction Event Name",
          },
          {
            type: "text",
            name: "interactionEvent3",
            label: "3rd Interaction Event Name",
          },

          {
            type: "text",
            name: "deeplinkName",
            label: "Deeplink Name",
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

export const addExtraTraitsForImageComponent = (editor) => {
  editor.Components.addType("image", {
    // isComponent: (el) => el.tagName === "button",
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      if (el && el.classList) {
        return el.classList.contains("image");
      }
      return false;
    },
    extend: "image",
    model: {
      defaults: {
        type: "input",
        // tagName: "button",
        traits: [
          ...editor.Components.getType("image").model.prototype.defaults.traits,
          {
            type: "text",
            name: "id",
            label: "ID",
            default: "1",
          },
          {
            type: "text",
            name: "eventType",
            label: "action event type",
            default: "onClick_deeplink",
          },
          {
            type: "text",
            name: "eventName",
            label: "action event name",
            default: "openGallery",
          },
          {
            changeProp: 1,
            type: "number",
            name: "centered",
            label: "Align Center",

            default: 0,
            placeholder: 0,
          },
        ],
        attributes: { type: "image" },
      },
    },
    extendView: "image",
  });
};

// Add the custom type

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

          {
            type: "text",
            name: "label1",
            label: "First Label",
            default: "ADD PRODCUTS",
          },
          {
            type: "text",
            name: "label2",
            label: "Second Label",
            default: "BUSINESS NAME",
          },
          {
            type: "text",
            name: "label3",
            label: "Third Label",
            default: "GST",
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
          width:100%;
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

export const addIMInput = (editor) => {
  editor.Components.addType("IMInput", {
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      // console.log("ed", el.classList);
      if (el && el.classList) {
        return el.classList.contains("IMInput");
      }
      return false;
    },
    model: {
      defaults: {
        attributes: { class: "IMInput", type: "IMInput" },
        tagName: "input",

        styles: `.IMInput {
    border: none;
    border-bottom: 2px solid teal;
    font-size: 16px;
    padding: 5px;
    outline: none;
  }`,
        traits: [
          // ...editor.Components.getType("input").model.prototype.defaults
          //   .traits,
          {
            type: "text",
            name: "eventName",
            label: "Event Name",
          },
          {
            type: "text",
            name: "placeHolder",
            label: "PlaceHolder",
            placeholder: "Company Name",
          },

          {
            type: "text",
            name: "stateID",
            label: "State ID",
            default: "1p",
          },
          
          {
            type: "number",
            name: "itemNo",
            label: "Item Number",
            default: 0,
          },
        ],
      },
    },
  });
};

export const addGSTOptions = (editor) => {
  editor.Components.addType("imgstoption", {
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      // console.log("ed", el.classList);
      if (el && el.classList) {
        return el.classList.contains("imgstoption");
      }
      return false;
    },
    model: {
      defaults: {
        attributes: {
          class: "imgstoption",
          type: "imgstoption",
        },
        styles: `
        .imgstoption {
  display: flex;
  align-items: center;
  font-family: Arial, sans-serif;
}

.circle {
  display: inline-block;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 2px solid #333333;
  background-color: transparent;
  margin-right: 10px;
}

.text {
  font-size: 16px;
  color: #333333;
}
        `,
        traits: [
          {
            type: "text",
            name: "id",
            label: "ID",
          },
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
            name: "optionType",
            label: "Option Type",
          },
        ],
      },
    },
  });
};

export const addBoxWithImage = (editor) => {
  editor.Components.addType("boxwithimage", {
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      // console.log("ed", el.classList);
      if (el && el.classList) {
        return el.classList.contains("boxwithimage");
      }
      return false;
    },
    model: {
      defaults: {
        attributes: {
          class: "boxwithimage",
          type: "boxwithimage",
        },
        styles: `.boxwithimage {
  font-family: Arial, sans-serif;
  font-size: 12px;
  color: #333;
  padding: 5px;
  border: 2px solid #ff6666;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  text-align:center;
  width:80%
}`,

        traits: [
          {
            type: "text",
            name: "id",
            label: "ID",
          },
          {
            type: "text",
            name: "warningText",
            label: "Warning Text",
          },
        ],
      },
    },
  });
};

export const addIMCheckBox = (editor) => {
  editor.Components.addType("IMCheckBox", {
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      // console.log("ed", el.classList);
      if (el && el.classList) {
        return el.classList.contains("IMCheckBox");
      }
      return false;
    },
    model: {
      defaults: {
        attributes: {
          class: "IMCheckBox",
          type: "IMCheckBox",
        },
        styles: `.option {
  display: flex;
  align-items: center;
  font-family: Arial, sans-serif;
}

.checkbox {
  width: 15px;
  height: 15px;
  border: 2px solid #333333;
  margin-right: 10px;
  position: relative;
}`,

        traits: [
          {
            type: "text",
            name: "id",
            label: "ID",
          },
          {
            type: "text",
            name: "warningText",
            label: "Warning Text",
          },
        ],
      },
    },
  });
};

export const addIMSOIBox = (editor) => {
  editor.Components.addType("IMSOIBox", {
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      // console.log("ed", el.classList);
      if (el && el.classList) {
        return el.classList.contains("IMSOIBox");
      }
      return false;
    },
    model: {
      defaults: {
        attributes: {
          class: "IMSOIBox",
          type: "IMSOIBox",
        },
        styles: `.IMSOIBox {
          font-family: Arial, sans-serif;
          max-width: 90%;
          margin: 0 auto;
          padding: 10px;
          border-left: 2px solid red;
          border-radius: 5px;
          background-color: #fffde7; 
          font-size: 12px; 
        }
        
        .note {
          margin-bottom: 6px;
          font-size: 10px; 
        }
        
        .item {
          display: flex;
          align-items: center;
          margin-bottom: 5px;
        }
        
        .business-name {
          margin-right: 10px;
          font-size: 12px; 
        }
        
        .cross {
          color: red;
          margin-right: 5px;
        }
        
        .correct-name {
          color: green;
          margin-right: 3px;
          font-size: 12px; 
        }
        
        .tick {
          color: green;
        }`,

        traits: [
          {
            type: "text",
            name: "id",
            label: "ID",
          },
          {
            type: "text",
            name: "topLine",
            label: "Top Line Text",
            default: "Note: Avoid these mistakes",
          },
          {
            type: "text",
            name: "bottomLine",
            label: "Bottom Line Text",
            default:
              "Note: Please enter the name of your business as given in your GST Registration or Business PAN card.",
          },
          {
            type: "text",
            name: "example1Wrong",
            label: "1st example wrong name",
            default: "Samsung",
          },
          {
            type: "text",
            name: "example1Correct",
            label: "1st example correct name",
            default: "Samsung Mobile Store",
          },
          {
            type: "text",
            name: "example2Wrong",
            label: "2nd example wrong name",
            default: "Furniture",
          },
          {
            type: "text",
            name: "example2Correct",
            label: "2nd example correct name",
            default: "Suresh Furnitures",
          },
          {
            type: "text",
            name: "example3Wrong",
            label: "3rd example wrong name",
            default: "Sunil Patel",
          },
          {
            type: "text",
            name: "example3Correct",
            label: "3rd example correct name",
            default: "Sunil Patel Stores",
          },
        ],
      },
    },
  });
};

export const addIMHeader = (editor) => {
  editor.Components.addType("header", {
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      // console.log("ed", el.classList);
      if (el && el.classList) {
        return el.classList.contains("header");
      }
      return false;
    },
    model: {
      defaults: {
        attributes: {
          class: "header",
          type: "header",
        },
        styles: `header {
  background-color: #0aa699;
  color: white;
  padding: 10px;
  font-family: Arial, sans-serif;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}`,
      },
    },
  });
};

export const addChips = (editor) => {
  editor.Components.addType("imchips", {
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      // console.log("ed", el.classList);
      if (el && el.classList) {
        return el.classList.contains("imchips");
      }
      return false;
    },
    model: {
      defaults: {
        attributes: {
          class: "imchips",
          type: "imchips",
        },
        styles: `.imchips {
  display: flex;
  flex-direction: row;
  gap: 5px;
  padding : 0px 5px;
}

.box {
  color: #0aa699;
  padding: 3px 5px;
  border-radius: 20px;
  border: 1px #0aa699 solid;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  text-align: center;
  font-size: 12px;
  flex: 0 0 25%
}`,

        traits: [
          {
            type: "text",
            name: "id",
            label: "ID",
          },
          {
            type: "text",
            name: "targetID",
            label: "Target ID",
            default: "10",
          },
          {
            type: "text",
            name: "entryID",
            label: "Entry ID",
            default: "1",
          },
          {
            type: "text",
            name: "interactionEvent1",
            label: "Interaction Event Name",
            default: "chipsSelected",
          },
        ],
      },
    },
  });
};
