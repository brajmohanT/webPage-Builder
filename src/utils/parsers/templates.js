//Classes for each components

/* TEXT */

export class TextLayer {
  constructor({
    type = "text",
    text = "",
    font = 16,
    fontName = 800003,
    align = "center",
    maxline = 4,
    color = "#000000",
    fontGlyphs = 400,
    // borderShape = { type: "circle", size: 0 },
    padding = 0,
    shadowPadding = 0,
    borderWidth = 0,
    borderColour = "#FFFFFF",
    // shadowShape = { type: "circle", size: 0 },
    bgColour = "#FFFFFF",
    identifier = "",
    hPadding = 0,
    vPadding = 5,
    // actions = [{}]
  }) {
    this.type = type;
    this.text = text;
    this.font = font;
    // this.fontName = fontName;
    this.align = align;
    // this.maxline = maxline;
    this.color = color;
    this.fontGlyphs = fontGlyphs;
    // this.borderShape = borderShape;
    // this.padding = padding;
    // this.shadowPadding = shadowPadding;
    // this.borderWidth = borderWidth;
    // this.borderColour = borderColour;
    // this.shadowShape = shadowShape;
    // this.bgColour = bgColour;
    this.identifier = identifier;
    // this.hPadding = hPadding;
    this.vPadding = vPadding;
    // this.actions = actions;
  }
}

/* const textLayer = new TextLayer({
    text: "Hello",
    font: 20,
    color: "#FF0000",
    // Add other properties as needed
}); */

/* BUTTON */

export class IMButton {
  constructor({
    type = "IMButton",
    identifier = "",
    label = "",
    vPadding = 0,
    fontWeight = "Bold",
    font = 18,
    radius = 23,
    // contentColour = "#FFFFFF",
    shape = "CircleShape",
    padding = 0,
    shadowPadding = 0,
    borderWidth = 0,
    // borderColour = "#FFFFFF",
    // borderShape = { type: "circle", size: 0 },
    // shadowShape = { type: "circle", size: 0 },
    bgColour = "#00A699",
    actions = [],
    hPadding = 0,
    fillWidth = 0.5,
  }) {
    this.type = type;
    this.label = label;
    // this.fontWeight = fontWeight;
    // this.font = font;
    // this.radius = radius;
    // this.contentColour = contentColour;
    this.shape = shape;
    // this.padding = padding;
    // this.shadowPadding = shadowPadding;
    // this.borderWidth = borderWidth;
    // this.borderColour = borderColour;
    // this.borderShape = borderShape;
    // this.shadowShape = shadowShape;
    // this.bgColour = bgColour;
    this.actions = actions;
    this.fillWidth = fillWidth;
    this.identifier = identifier;
    // this.hPadding = hPadding;
    this.vPadding = vPadding;
  }
}

/* 
const button = new IMButton({
    label: "Click Me",
    font: 20,
    shape: "RectangleShape",
    // Add other properties as needed
});

*/

/* IMSuggestionInput */

export class IMSuggestionInput {
  constructor({
    type = "IMSuggestionInput",
    identifier,
    label = "",
    actions = [
      {
        type: "onClick_interactionEvent",
        event_name: "add product1",
      },
    ],
    hPadding = 0,
    vPadding = 0,
    padding = 0,
    shadowPadding = 0,
    borderWidth = 0,
    // borderShape = { type: "circle", size: 0 },
    borderColour = "#FFFFFF",
    // shadowShape = { type: "circle", size: 0 },
    bgColour = "#FFFFFF",
    // actions = [{}],
    itemNo = 0,
    stateID = "1p"
  }) {
    this.type = type;
    this.identifier = identifier;
    this.label = label;
    this.actions = actions;
    // this.hPadding = hPadding;
    this.vPadding = vPadding;
    // this.padding = padding;
    // this.shadowPadding = shadowPadding;
    // this.borderWidth = borderWidth;
    // this.borderShape = borderShape;
    // this.borderColour = borderColour;
    // this.shadowShape = shadowShape;
    // this.bgColour = bgColour;
    // this.actions = actions;
    this.itemNo = itemNo;
    this.stateID = stateID;
  }
}

/* 
    const suggestionInput = new IMSuggestionInput({
    label: "Type here",
    identifier: "input1",
    // Add other properties as needed
});

*/

/* IMImage */

export class IMImage {
  constructor({
    type = "image",
    identifier,
    centered = 0,
    padding = 0,
    shadowPadding = 0,
    borderWidth = 0,
    borderColour = "#FFFFFF",
    // shadowShape = { type: "circle", size: 0 },
    bgColour = "#FFFFFF",
    hPadding = 0,
    vPadding = 5,
    // borderShape = { type: "circle", size: 0 },
    actions = [
      {
        type: "onClick_deeplink",
        deeplink: "openGallery",
      },
    ],
    imageSource = 0,
  }) {
    this.type = type;
    this.identifier = identifier;
    this.centered = centered;
    // this.padding = padding;
    // this.shadowPadding = shadowPadding;
    // this.borderWidth = borderWidth;
    // this.borderColour = borderColour;
    // this.shadowShape = shadowShape;
    // this.bgColour = bgColour;
    // this.hPadding = hPadding;
    this.vPadding = vPadding;
    // this.borderShape = borderShape;
    this.actions = actions;
    this.imageSource = imageSource;
  }
}

/* 
    const image = new IMImage({
    identifier: "image1",
    // Add other properties as needed
});

*/

/* IMSOIProgressBar */

export class IMSOIProgressBar {
  constructor({
    type = "IMSOIProgressBar",
    label = "",
    identifier,
    hPadding = 0,
    vPadding = 0,
    // actions = [{}],
    totalScreens = 0,
    // borderShape = { type: "circle", size: 0 },
    currentScreen = 0,
    screenTexts = [
      { label: "ADD PRODCUTS" },
      { label: "BUSINESS NAME" },
      { label: "GST" },
    ],
    inputShape = "Rectangle",
    padding = 0,
    shadowPadding = 0,
    borderWidth = 0,
    borderColour = "#FFFFFF",
    // shadowShape = { type: "circle", size: 0 },
    bgColour = "#FFFFFF",
  }) {
    this.type = type;
    this.label = label;
    this.identifier = identifier;
    // this.hPadding = hPadding;
    this.vPadding = vPadding;
    // this.actions = actions;
    // this.totalScreens = totalScreens;
    // this.borderShape = borderShape;
    this.currentScreen = currentScreen;
    this.screenTexts = screenTexts;
    this.inputShape = inputShape;
    // this.padding = padding;
    // this.shadowPadding = shadowPadding;
    // this.borderWidth = borderWidth;
    // this.borderColour = borderColour;
    // this.shadowShape = shadowShape;
    // this.bgColour = bgColour;
  }
}

/* 
const progressBar = new IMSOIProgressBar({
    label: "Progress",
    identifier: "progress1",
    // Add other properties as needed
});
*/

/* HorizontalList */

export class HorizontalList {
  constructor({
    type = "hlist",
    identifier,
    hPadding = 0,
    vPadding = 0,
    contents = [],
    // actions = [{}],
    padding = 0,
    shadowPadding = 0,
    borderWidth = 0,
    borderColour = "#FFFFFF",
    // borderShape = { type: "circle", size: 0 },
    // shadowShape = { type: "circle", size: 0 },
    bgColour = "#FFFFFF",
  }) {
    this.type = type;
    this.identifier = identifier;
    // this.hPadding = hPadding;
    this.vPadding = vPadding;
    this.contents = contents;
    // this.actions = actions;
    // this.padding = padding;
    // this.shadowPadding = shadowPadding;
    // this.borderWidth = borderWidth;
    // this.borderColour = borderColour;
    // this.borderShape = borderShape;
    // this.shadowShape = shadowShape;
    // this.bgColour = bgColour;
  }
}

/* 
    const horizontalList = new HorizontalList({
    contents: [],
    identifier: "list1",
    // Add other properties as needed
});

*/

/* List */

export class ListLayer {
  constructor({
    contents = [{}],
    identifier,
    hPadding = 0,
    vPadding = 0,
    // actions = [{}],
    padding = 0,
    shadowPadding = 0,
    borderWidth = 0,
    borderColour = "#FFFFFF",
    // shadowShape = { type: "circle", size: 0 },
    bgColour = "#FFFFFF",
    // borderShape = { type: "circle", size: 0 }
  }) {
    this.contents = contents;
    this.identifier = identifier;
    this.hPadding = hPadding;
    this.vPadding = vPadding;
    // this.actions = actions;
    this.padding = padding;
    this.shadowPadding = shadowPadding;
    this.borderWidth = borderWidth;
    this.borderColour = borderColour;
    // this.shadowShape = shadowShape;
    this.bgColour = bgColour;
    // this.borderShape = borderShape;
  }
}

/* 
    const listLayer = new ListLayer({
    contents: [{}],
    identifier: "list1",
    // Add other properties as needed
});

*/

export class SoiRadioButton {
  constructor({
    type = "soiradioButton",
    label = "",
    data = [],
    identifier = "",
    actions = [
      {
        type: "onClick_interactionEvent",
        event_name: "stat data",
      },
    ],
  }) {
    this.type = type;
    // this.label = label;
    this.data = data.map((item) => new IMgstoption(item));
    this.identifier = identifier;
    this.actions = actions;
  }
}

export class IMgstoption {
  constructor({ firstText = "", secondText = "", type = "" }) {
    this.firstText = firstText;
    this.secondText = secondText;
    this.type = type;
  }
}

export class IMInput {
  constructor({
    type = "IMInput",
    label = "",
    identifier,
    // hPadding = 0,
    // vPadding = 0,
    /* fillWidth = 0.0,
    padding = 0,
    shadowPadding = 0,
    borderWidth = 0,
    borderShape = { type: "circle", size: 0 },
    borderColour = "#FFFFFF",
    shadowShape = { type: "circle", size: 0 },
    bgColour = "#FFFFFF", */
    actions = [],
    // toDisplayInsideBox = false,
  } = {}) {
    this.label = label;
    this.type = type;
    this.identifier = identifier;
    // this.hPadding = hPadding;
    // this.vPadding = vPadding;
    // this.fillWidth = fillWidth;
    // this.padding = padding;
    // this.shadowPadding = shadowPadding;
    // this.borderWidth = borderWidth;
    // this.borderShape = borderShape;
    // this.borderColour = borderColour;
    // this.shadowShape = shadowShape;
    // this.bgColour = bgColour;
    this.actions = actions;
    // this.toDisplayInsideBox = toDisplayInsideBox;
  }
}

export class BoxWithImage {
  constructor({
    type = "boxwithimage",
    identifier = "",
    text = "",
    font = 16,
    color = "#000000",
    vPadding = 10,
  }) {
    this.type = type;
    this.identifier = identifier;
    this.text = text;
    this.font = font;
    this.color = color;
    this.vPadding = vPadding;
  }
}

export class IMCheckBox {
  constructor({
    actions = [
      {
        type: "onClick_interactionEvent",
        event_name: "tnc data",
      },
    ],
    identifier = "",
    type = "IMCheckBox",
    vPadding = 10,
  }) {
    this.actions = actions;
    this.identifier = identifier;
    this.type = type;
    this.vPadding = vPadding;
  }
}

export class IMSOIBox {
  constructor({
    type = "IMSOIBox",
    topLine = "Note: Avoid these mistakes",
    bgColour = "#FFfff7",
    bottomLine = "Note: Please enter the name of your business as given in your GST Registration or Business PAN card.",
    identifier = "primary_list_item_4",
    insideData = [
      {
        firstText: "Samsung",
        secondText: "Samsung Mobile Store",
      },
      {
        firstText: "Furniture",
        secondText: "Suresh Furnitures",
      },
      {
        firstText: "Sunil Patel",
        secondText: "Sunil Patel Stores",
      },
    ],
    vPadding = 50,
  }) {
    this.type = type;
    this.topLine = topLine;
    this.bgColour = bgColour;
    this.bottomLine = bottomLine;
    this.identifier = identifier;
    this.insideData = insideData;
    this.vPadding = vPadding;
  }
}

/* Page */

export class Page {
  constructor(identifier = "", type = "list", contents = [], pageType) {
    this.pageType = pageType;
    this.data = {
      identifier: identifier,
      type: type,
      contents: contents,
    };
  }
}

/* 
 const page3 = new Page("page3", "list", []);

*/



export class ImChips {
  constructor({
    type = "imchips",
    text = "product 1",
    identifier = "primary_list_item_222",
    targetID = "10",
    entryID = "1",
    font = 16,
    color = "#000000",
    fontGlyphs = 400,
    actions = [
      {
        type: "onClick_interactionEvent",
        event_name: "chipsSelected",
      },
    ],
  }) {
    this.type = type;
    this.text = text;
    this.identifier = identifier;
    this.targetID = targetID;
    this.entryID = entryID;
    this.font = font;
    this.color = color;
    this.fontGlyphs = fontGlyphs;
    this.actions = actions;
  }
}
