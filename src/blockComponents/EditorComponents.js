// src/components/EditorComponents.js
export const addButtonComponentType = (editor) => {
  editor.Components.addType("button", {
    // isComponent: (el) => el.tagName === "button",
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      if (el && el.classList) {
        return el.classList.contains("button");
      }
      return false;
    },
    extend:'button',
    model: {
      defaults: {
        type: "button",
        // tagName: "button",
        traits: [
          {
            type: "text",
            name: "id",
          },
          {
            type: "text",
            name: "action",
          },
          {
            type: "event",
            name: "onclick",
            label: "Click Event",
          },
          {
            type: "text",
            name: "text",
            label: "Button Text",
            changeProp:1
          },
        ],
        attributes: { type: "button"},
      },
    },
    extendView: 'button'
  });
};

export const addHamburgerComponentType = (editor) => {
  editor.Components.addType("solidblock", {
    // isComponent: (el) => el.classList.contains('solidblock'),
    isComponent: (el) => {
      // Check if the element is a valid DOM element
      if (el && el.classList) {
        return el.classList.contains("solidblock");
      }
      return false;
    },
    model: {
      defaults: {
        /*  styles: `.block{
          width: 30px;
          height: 20px;
          background-color: #333;
          color: white;
          padding: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
        }`, */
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
            changeProp: 1, // This ensures that the trait changes are reflected in the component
          },
        ],
      },
    },
  });
};

export const addBorderProp = (editor) => {
  const sm = editor.StyleManager;
  console.log("styleManger sections", sm.getSectors());

  console.log(
    "propertyoes",
    sm.getProperty("decorations", "border")
  );
  console.log("builtIn", JSON.stringify(sm.getBuiltIn("border")));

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
    type: 'composite',
    property: 'border-width',
    label: 'Border Width',
    properties: [
      {
        type: 'number',
        units: ['px'],
        default: '0',
        property: 'border-top-width',
        name: 'Top',
        label: 'Top',
      },
      {
        type: 'number',
        units: ['px'],
        default: '0',
        property: 'border-right-width',
        name: 'Right',
        label: 'Right',
      },
      {
        type: 'number',
        units: ['px'],
        default: '0',
        property: 'border-bottom-width',
        name: 'Bottom',
        label: 'Bottom',
      },
      {
        type: 'number',
        units: ['px'],
        default: '0',
        property: 'border-left-width',
        name: 'Left',
        label: 'Left',
      },
    ],
  });

};
