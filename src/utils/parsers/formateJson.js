// Import classes from your classes file
import { extractBorderProps, findValueByKey } from "../sharedFunctions";
import {
  IMButton,
  IMImage,
  IMSuggestionInput,
  HorizontalList,
  ListLayer,
  Page,
  TextLayer,
} from "./templates";

export function flattenAttributes(json) {
  function flattenObject(obj) {
    const result = { ...obj };

    if (obj.attributes) {
      Object.assign(result, obj.attributes);
      delete result.attributes;
    }

    if (obj.components) {
      result.components = obj.components.map(flattenObject);
    }

    return result;
  }

  return Array.isArray(json) ? json.map(flattenObject) : flattenObject(json);
}

// Example usage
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
];

const flattenedJSON = flattenAttributes(htmlJSON);
console.log(flattenedJSON);

///Maping of json to im page json

// Function to process producedJSON and populate page.contents
export function processProducedJSON(producedJSON) {
  const page = new Page("primary_list_item_51", "list", [],"product");
  producedJSON.forEach((item) => {
    let mappedProps;
    let cleanMappedProps;
    let itemobj;
    let extractedCssProp;
    switch (item.type) {
      case "button":
        // Map properties one by one
        mappedProps = {
          label: item.text,
          color: item.color,
          identifier: item.id,
        };
        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new IMButton(cleanMappedProps);
        page.data.contents.push(itemobj);
        break;
      case "image":
        mappedProps = {
          type: item.type,
          imageSource: "1",
          action: [{}],
          identifier: item.id,
        };
        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new IMImage(cleanMappedProps);
        page.data.contents.push(itemobj);

        break;
      case "IMSuggestionInput":
        page.data.contents.push(new IMSuggestionInput(item));
        break;
      case "HorizontalList":
        page.data.contents.push(new HorizontalList(item));
        break;
      case "ListLayer":
        page.data.contents.push(new ListLayer(item));
        break;
      case "text":
        if (item.void) {
          //input filed
          //consider it IMSuggestionInput field

          extractedCssProp = extractBorderProps(item.border);
          mappedProps = {
            label: item.placeholder,
            height: item.height,
            width: item.height,
            borderWidth: extractedCssProp
              ? extractedCssProp.borderWidth
              : undefined,
            borderColor: extractedCssProp
              ? extractedCssProp.borderColor
              : undefined,
            borderStyle: extractedCssProp
              ? extractedCssProp.borderStyle
              : undefined,
            identifier: item.id,
          };
          // Remove undefined properties
          cleanMappedProps = Object.fromEntries(
            Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
          );
          itemobj = new IMSuggestionInput(cleanMappedProps);
          page.data.contents.push(itemobj);
        } else {
          //txt field
          mappedProps = {
            text: findValueByKey(item, "content"),
            align: item["text-align"],
            color: item.color,
            identifier: item.id,
          };
          // Remove undefined properties
          cleanMappedProps = Object.fromEntries(
            Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
          );
          itemobj = new TextLayer(cleanMappedProps);
          page.data.contents.push(itemobj);
        }
        break;

      case "soiprogressbar":
        mappedProps = {
          type: "IMSOIProgressBar",
          currentScreen: 2,
          action: [{}],
          identifier: item.id,
        };
        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new IMImage(cleanMappedProps);
        page.data.contents.push(itemobj);

        break;

      default:
        // Handle unsupported types
        break;
    }
  });
  console.log("pageNew JSON", JSON.stringify(page));
  return JSON.stringify(page);
}
