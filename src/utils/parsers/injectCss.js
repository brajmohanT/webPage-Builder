export function addStylestoJSON(htmlJSON, cssCode) {
  // Define a helper function to convert CSS rules to inline styles
  const cssToInlineStyle = (cssRules) => {
    const styles = {};
    cssRules.split("}").forEach((rule) => {
      if (rule.trim()) {
        const [selector, declarations] = rule.split("{");
        const style = declarations.split(";").reduce((acc, declaration) => {
          const [property, value] = declaration.split(":");
          if (property && value) {
            acc[property.trim()] = value.trim();
          }
          return acc;
        }, {});
        styles[selector.trim()] = style;
      }
    });
    return styles;
  };

  // Convert CSS code to an object of inline styles
  const inlineStyles = cssToInlineStyle(cssCode);
  // console.log("InlineCSS::", JSON.stringify(inlineStyles));

  // Recursive function to add styles to JSON elements
  const addStyles = (components) => {
    if (Array.isArray(components)) {
      components.forEach((component) => {
        if (component.type === "custom-code") {
          return;
        }

        if (component.attributes && component.attributes.id) {
          const id = component.attributes.id;
          if (inlineStyles[`#${id}`]) {
            Object.assign(component, inlineStyles[`#${id}`]);
          }
        }

        if (component.classes) {
          component.classes.forEach((cls) => {
            if (inlineStyles[`.${cls.name}`]) {
              Object.assign(component, inlineStyles[`.${cls.name}`]);
            }
          });
        }

        if (component.components) {
          addStyles(component.components);
        }
      });
    } else if (typeof components === "object") {
      if (components.type === "custom-code") {
        return;
      }

      if (components.attributes && components.attributes.id) {
        const id = components.attributes.id;
        if (inlineStyles[`#${id}`]) {
          Object.assign(components, inlineStyles[`#${id}`]);
        }
      }

      if (components.classes) {
        components.classes.forEach((cls) => {
          if (inlineStyles[`.${cls.name}`]) {
            Object.assign(components, inlineStyles[`.${cls.name}`]);
          }
        });
      }

      if (components.components) {
        addStyles(components.components);
      }
    }
  };

  // Add styles to the JSON
  addStyles(htmlJSON);

  /*  console.log("tyepOF ",typeof(htmlJSON));
  const jsonData = JSON.parse(htmlJSON);*/
  const filteredData = htmlJSON.filter((obj) => obj.type !== "custom-code");

  // console.log("FileredDATA:: ", JSON.stringify(filteredData));
  return filteredData;
}

const htmlJSON = [
  {
    name: "Row",
    droppable: ".gjs-cell",
    resizable: {
      tl: 0,
      tc: 0,
      tr: 0,
      cl: 0,
      cr: 0,
      bl: 0,
      br: 0,
      minDim: 1,
    },
    classes: [
      {
        name: "gjs-row",
        private: 1,
      },
    ],
    attributes: {
      id: "idzv",
    },
    components: [
      {
        name: "Cell",
        draggable: ".gjs-row",
        resizable: {
          tl: 0,
          tc: 0,
          tr: 0,
          cl: 0,
          cr: 1,
          bl: 0,
          br: 0,
          minDim: 1,
          bc: 0,
          currentUnit: 1,
          step: 0.2,
        },
        classes: [
          {
            name: "gjs-cell",
            private: 1,
          },
        ],
        attributes: {
          id: "ih3l",
        },
        components: [
          {
            type: "text",
            attributes: {
              id: "i21w",
            },
            components: [
              {
                tagName: "span",
                attributes: {
                  id: "docs-internal-guid-0b8edc8b-7fff-23c3-bff3-983d03e1083b",
                },
                components: [
                  {
                    tagName: "span",
                    type: "text",
                    attributes: {
                      id: "ioaz",
                    },
                    components: [
                      {
                        type: "textnode",
                        content: "Sell on IndiaMART for Free",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    type: "text",
    attributes: {
      id: "i947",
    },
    components: [
      {
        type: "textnode",
        content:
          "Add 3 products you wish to sell, you can add more products later",
      },
    ],
  },
  {
    attributes: {
      id: "iftxc",
    },
    components: [
      {
        type: "label",
        attributes: {
          id: "iwnvz",
        },
        components: [
          {
            type: "textnode",
            content: "1st product/service name",
          },
        ],
      },
      {
        type: "input",
        void: true,
        attributes: {
          type: "text",
          id: "i51fy",
        },
      },
    ],
  },
  {
    type: "button",
    attributes: {
      type: "button",
      id: "i6v4s",
    },
    text: "Next",
    components: [
      {
        type: "textnode",
        content: "Next",
      },
    ],
  },
];

const cssCode = `
  * {
  box-sizing: border-box;
}
body {
  margin: 0;
}
.gjs-row{
  display:table;
  padding:10px;
  width:100%;
}
.gjs-cell{
  width:8%;
  display:table-cell;
  height:75px;
}
#i21w{
  padding:10px;
}
#ioaz{
  font-size:11pt;
  font-family:Arial, sans-serif;
  background-color:transparent;
  font-variant-numeric:normal;
  font-variant-east-asian:normal;
  font-variant-alternates:normal;
  font-variant-position:normal;
  vertical-align:baseline;
  white-space-collapse:preserve;
}
#i947{
  padding:10px;
}
#iftxc{
  display:flex;
  flex-direction:column;
  gap:8px;
}
#iwnvz{
  color:#0aa699;
}
#i51fy{
  border:none;
  outline:none;
  background-color:transparent;
  color:#0aa699;
  border-bottom:2px solid #0aa699;
  padding-bottom:4px;
  width:80%;
}
#iaqvg{
  display:flex;
  flex-direction:column;
  gap:8px;
}
@media (max-width: 768px){
  .gjs-cell{
    width:100%;
    display:block;
  }
}
@media (max-width: 575px){
  #idzv{
    top:0px;
    left:0px;
    background-color:#0aa699;
  }
  #ih3l{
    width:100%;
    height:30px;
  }
  #i21w{
    height:30px;
  }
  #ioaz{
    color:#ffffff;
    margin:0px 0px 0px 20px;
    transform: translateX(-12px) translateY(3px);
  }
  #i947{
    transform: translateX(0px) translateY(66px);
    text-align:center;
  }
  #iku2{
    transform: translateX(0px) translateY(118px);
  }
  #i51fy{
    margin:0px 0px 0px 10px;
  }
  #iftxc{
    transform: translateX(0px) translateY(98px);
  }
  #iwnvz{
    margin:0px 0px 0px 10px;
  }
  #i6v4s{
    left:92px;
    top:452px;
    position:static;
    transform: translateX(85px) translateY(182px);
    height:30px;
    text-align:center;
    background-color:#0aa699;
    border-radius:20px 20px 20px 20px;
    border:0px solid #ffffff;
    width:150px;
    color:#ffffff;
  }
  #i52sl{
    transform: translateX(0px) translateY(37px);
  }
  #iaqvg{
    transform: translateX(0px) translateY(43px);
  }
}

`;

// const modifiedJSON = addStylestoJSON(htmlJSON, cssCode);
// console.log(modifiedJSON);
