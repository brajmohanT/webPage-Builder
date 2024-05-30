// Import classes from your classes file
import {
  extractBorderProps,
  extractTranslateValues,
  findValueByKey,
  parseMarginString,
} from "../sharedFunctions";
import { addStylestoJSON } from "./injectCss";
import {
  IMButton,
  IMImage,
  IMSuggestionInput,
  HorizontalList,
  ListLayer,
  Page,
  TextLayer,
  IMSOIProgressBar,
  IMInput,
  SoiRadioButton,
  IMgstoption,
  BoxWithImage,
  IMCheckBox,
  IMSOIBox,
  ImChips,
} from "./templates";

export function prepareJSONBodyForWriteAPI(
  pagesArray,
  editor,
  pageOrderObjArray
) {
  const finalUIObj = { version: 1 };

  let pageIndexAndNameMapObj = {};

  for (let i = 0; i < pagesArray.length; i++) {
    const pageName = pagesArray[i].attributes.name;
    pageIndexAndNameMapObj[pageName] = i;
  }
  console.log("pageIndexAndNameMapObj  ", pageIndexAndNameMapObj);

  for (let j = 0; j < pageOrderObjArray.length; j++) {
    const pageNameFromOrderObject = pageOrderObjArray[j].pageName;

    console.log("PageName from order object ", pageNameFromOrderObject);
    console.log("pageIndexAndNameMapObj  ", pageIndexAndNameMapObj);
    console.log("page Index ", pageIndexAndNameMapObj[pageNameFromOrderObject]);

    const pageIndexInPageArray =
      pageIndexAndNameMapObj[pageNameFromOrderObject];

    if (
      pageNameFromOrderObject &&
      (pageIndexInPageArray || pageIndexInPageArray === 0)
    ) {
      const pageObj = preparePageObject(
        pagesArray[pageIndexInPageArray],
        editor,
        pageNameFromOrderObject
      );
      finalUIObj[`page${j + 1}`] = pageObj;
    } else {
      console.log("break ");
      break;
    }
  }

  // for (let i = 0; i < pageOrderObjArray.length; i++) {
  //   const pageIndex = parseInt(pageOrderObjArray[i].index);
  //   const pageName = pageOrderObjArray[i].pageName || `page${i + 1}`;
  //   console.log("Pages Array::", JSON.stringify(pagesArray));

  //   //Include pages whose index filed are not empty and index is <Number of pages
  //   if (!isNaN(pageIndex) && pageIndex >= 0 && pageIndex < pagesArray.length) {
  //     const pageObj = preparePageObject(
  //       pagesArray[pageIndex],
  //       editor,
  //       pageName
  //     );
  //     finalUIObj[`page${i + 1}`] = pageObj;
  //   }

  //   if (!pageOrderObjArray[i].pageName) {
  //     break;
  //   }
  // }

  if (Object.keys(finalUIObj).length === 1) {
    // Only 'version' property exists, no pages were added
    return false;
  }

  // const finalUIObjStringified = JSON.stringify(finalUIObj);
  // console.log("Final UI Object with version num", finalUIObjStringified);
  return finalUIObj;
}

function preparePageObject(pageObject, editor, pageName) {
  /* 
  const pageManager = editor.Pages;
      console.log("All Pages Array", pageManager.getAll());
      console.log("First Page name", pageManager.getAll()[0].attributes.name);
      console.log("First page id", pageManager.getAll()[0].id);
      console.log(
        "Second page mainComponent",
        JSON.stringify(pageManager.getAll()[1].getMainComponent())
      );
      const comps = JSON.stringify(pageManager.getAll()[1].getMainComponent());
      console.log("componenst", JSON.parse(comps).components);
    }, */
  // console.log("pageObject", JSON.stringify(pageObject));

  const mainComponent = JSON.stringify(pageObject.getMainComponent());

  const pageStyles = editor.getCss({ mainComponent });

  const editorPageJsonData = JSON.parse(mainComponent).components;

  // console.log("editorPageJsonData ", JSON.stringify(editorPageJsonData));
  // console.log("type of editorPageJsonData ", typeof(editorPageJsonData));

  const modifiedJSON = addStylestoJSON(editorPageJsonData, pageStyles);

  const flattenedJSON = flattenAttributes(modifiedJSON);

  const finalPageObject = createPageBasedOnName(flattenedJSON, pageName);

  /*  console.log("pageStyles", pageStyles);
  console.log("editorPageJsonData", editorPageJsonData);
  console.log("modifiedJSON", modifiedJSON);
  console.log("finalPageObject", finalPageObject); */

  return finalPageObject;
}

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
// console.log(flattenedJSON);

///Maping of json to im page json

// Function to process producedJSON and populate page.contents
export function createPageBasedOnName(producedJSON, pageName) {
  let page;
  console.log("CreatePageBasedOnName ", producedJSON, pageName);

  switch (pageName) {
    case "company":
      page = new Page("primary_list_item_51", "list", [], "company");
      break;

    case "product":
      page = new Page("primary_list_item_5", "list", [], "product");
      break;

    case "gst":
      page = new Page("primary_list_item_54", "list", [], "gst");
      break;

    case "address":
      page = new Page("primary_list_item_87", "list", [], "address");
      break;

    default:
      break;
  }

  if(page && page.data.contents)
    objectFormate(page.data.contents, producedJSON);

  // console.log(`${pageName} JSON`, JSON.stringify(page));
  return { ...page };
}

//Loop through item objects and push those at given place with proper formating
function objectFormate(parent, itemObjectsArray) {
  itemObjectsArray.forEach((item) => {
    let mappedProps;
    let cleanMappedProps;
    let itemobj;
    let extractedCssProp = {};
    switch (item.type) {
      case "button":
        // Map properties one by one
        mappedProps = {
          type: "IMButton",
          identifier: item.id,
          label: item.text,
          color: item.color,
          vPadding: 30,
          fillWidth: 0.5,
          actions: createActions(item) /* [
            {
              event_name: item.eventName,
              type: item.eventType,
            },
            // {
            //   event_name: item.eventName2,
            //   type: item.eventType,
            // },
            {
              deeplink: item.deeplinkName,
              type: item.deeplinkType,
            },
          ], */,
        };
        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new IMButton(cleanMappedProps);
        parent.push(itemobj);
        break;

      case "image":
        mappedProps = {
          type: item.type,
          // identifier: item.id,
          identifier: item.id,
          centered: item.centered ? parseInt(item.centered) : 0,
          imageSource: 9,
          action: [
            {
              type: "onClick_deeplink",
              deeplink: "openGallery",
            },
          ],
        };
        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new IMImage(cleanMappedProps);
        parent.push(itemobj);

        break;

        /* case "IMSuggestionInput": */
        mappedProps = {
          actions: [
            {
              type: item.eventType,
              event_name: item.eventName,
            },
          ],
        };
        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new IMSuggestionInput(cleanMappedProps);
        parent.push(itemobj);

        break;

      case "ListLayer":
        parent.push(new ListLayer(item));
        break;

      case "text":
        if (item.void) {
          //input filed
          //consider it IMSuggestionInput field

          extractedCssProp = extractBorderProps(item.border);
          mappedProps = {
            type: "IMSuggestionInput",
            identifier: item.id,
            label: item.placeholder,
            vPadding: 10,
            actions: [
              {
                type: item.eventType,
                event_name: item.eventName,
              },
            ],
            stateID: item.stateID || "1p",

            height: item.height,
            width: item.height,
            itemNo: parseInt(item.itemNo),
            
            /*  borderWidth: extractedCssProp
              ? extractedCssProp.borderWidth
              : undefined,
            borderColor: extractedCssProp
              ? extractedCssProp.borderColor
              : undefined,
            borderStyle: extractedCssProp
              ? extractedCssProp.borderStyle
              : undefined, */
          };
          // Remove undefined properties
          cleanMappedProps = Object.fromEntries(
            Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
          );
          itemobj = new IMSuggestionInput(cleanMappedProps);
          parent.push(itemobj);
        } else {
          //txt field
          if (item.margin) extractedCssProp = parseMarginString(item.margin);
          mappedProps = {
            text: findValueByKey(item, "content"),
            align: item["text-align"],
            color: item.color,
            identifier: item.id,
            ...(extractedCssProp.marginTop
              ? { vPadding: extractedCssProp.marginTop }
              : {}),
          };

          // Remove undefined properties
          cleanMappedProps = Object.fromEntries(
            Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
          );
          itemobj = new TextLayer(cleanMappedProps);
          parent.push(itemobj);
        }
        break;

      case "soiprogressbar":
        mappedProps = {
          type: "IMSOIProgressBar",
          identifier: "primary_list_item_0",
          label: "Next",
          inputShape: "circle",
          currentScreen: item.currentScreen,
          vPadding: 0,
          screenTexts: [
            { label: item.label1 },
            { label: item.label2 },
            { label: item.label3 },
          ],
        };
        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new IMSOIProgressBar(cleanMappedProps);
        parent.push(itemobj);

        break;

      case "hlist":
        mappedProps = {
          type: "hlist",
          identifier: item.id,
          vPadding: 20,
          contents: [],
        };

        if (item.components)
          objectFormate(mappedProps.contents, item.components);

        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new HorizontalList(cleanMappedProps);
        parent.push(itemobj);

        break;

      case "IMInput":
        mappedProps = {
          type: item.type,
          identifier: item.id,
          actions: [
            {
              type: "onClick_interactionEvent",
              event_name: "input company",
            },
          ],
        };

        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new IMInput(cleanMappedProps);
        parent.push(itemobj);

        break;

      case "soiradiobtncontainer":
        mappedProps = {
          type: "soiradioButton",
          identifier: item.id,
          vPadding: 20,
          data: [],
        };

        //this is to include the data/gstOption in the SOIRadioBtn
        if (item.components) objectFormate(mappedProps.data, item.components);

        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new SoiRadioButton(cleanMappedProps);
        parent.push(itemobj);

        break;

      case "imgstoption":
        mappedProps = {
          firstText: item.firstText,
          secondText: item.secondText,
          type: item.optionType,
        };

        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new IMgstoption(cleanMappedProps);
        parent.push(itemobj);

        break;

      case "boxwithimage":
        mappedProps = {
          type: item.type,
          identifier: item.id,
          text: item.warningText,
          font: 16,
          color: "#000000",
          vPadding: 10,
        };

        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new BoxWithImage(cleanMappedProps);
        parent.push(itemobj);

        break;

      case "IMCheckBox":
        mappedProps = {
          type: item.type,
          identifier: item.id,
          // text: item.warningText,
          actions: [
            {
              type: "onClick_interactionEvent",
              event_name: "tnc data",
            },
          ],
          vPadding: 10,
        };

        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new IMCheckBox(cleanMappedProps);
        parent.push(itemobj);

        break;

      case "IMSOIBox":
        mappedProps = {
          type: item.type,
          identifier: item.id,
          topLine: item.topLine,
          bottomLine: item.bottomLine,

          insideData: createSOIBOXinsideData(item),
          vPadding: 100,
        };

        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new IMSOIBox(cleanMappedProps);
        parent.push(itemobj);

        break;

      case "imchips":
        mappedProps = {
          type: item.type,
          identifier: item.id,

          text: "product 1",
          targetID: item.targetID,
          entryID: item.entryID,
          font: 16,
          color: "#000000",
          fontGlyphs: 400,
          actions: [
            {
              type: "onClick_interactionEvent",
              event_name: item.interactionEvent1,
            },
          ],
        };

        // Remove undefined properties
        cleanMappedProps = Object.fromEntries(
          Object.entries(mappedProps).filter(([_, v]) => v !== undefined)
        );
        itemobj = new ImChips(cleanMappedProps);
        parent.push(itemobj);

        break;

      default:
        // Handle unsupported types
        break;
    }
  });
}

function createActions(item) {
  const actions = [];

  if (item.interactionEvent1 && item.interactionEvent1.trim() !== "") {
    actions.push({
      type: "onClick_interactionEvent",
      event_name: item.interactionEvent1,
    });
  }
  if (item.interactionEvent2 && item.interactionEvent2.trim() !== "") {
    actions.push({
      type: "onClick_interactionEvent",
      event_name: item.interactionEvent2,
    });
  }
  if (item.interactionEvent3 && item.interactionEvent3.trim() !== "") {
    actions.push({
      type: "onClick_interactionEvent",
      event_name: item.interactionEvent3,
    });
  }

  if (item.deeplinkName && item.deeplinkName.trim() !== "") {
    actions.push({
      type: "onClick_deeplink",
      deeplink: item.deeplinkName,
    });
  }

  // You can add more conditions here for other action properties

  return actions;
}

function createSOIBOXinsideData(item) {
  const insideData = [];

  if (
    item.example1Wrong &&
    item.example1Wrong.trim() !== "" &&
    item.example1Correct &&
    item.example1Correct.trim() !== ""
  ) {
    insideData.push({
      firstText: item.example1Wrong,
      secondText: item.example1Correct,
    });
  }

  if (
    item.example2Wrong &&
    item.example2Wrong.trim() !== "" &&
    item.example2Correct &&
    item.example2Correct.trim() !== ""
  ) {
    insideData.push({
      firstText: item.example2Wrong,
      secondText: item.example2Correct,
    });
  }
  if (
    item.example3Wrong &&
    item.example3Wrong.trim() !== "" &&
    item.example3Correct &&
    item.example3Correct.trim() !== ""
  ) {
    insideData.push({
      firstText: item.example3Wrong,
      secondText: item.example3Correct,
    });
  }

  return insideData;
}
