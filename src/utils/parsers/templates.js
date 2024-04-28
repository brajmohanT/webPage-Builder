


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
        vPadding = 0,
        actions = [{}]
    }) {
        this.type = type;
        this.text = text;
        this.font = font;
        this.fontName = fontName;
        this.align = align;
        this.maxline = maxline;
        this.color = color;
        this.fontGlyphs = fontGlyphs;
        // this.borderShape = borderShape;
        this.padding = padding;
        this.shadowPadding = shadowPadding;
        this.borderWidth = borderWidth;
        this.borderColour = borderColour;
        // this.shadowShape = shadowShape;
        this.bgColour = bgColour;
        this.identifier = identifier;
        this.hPadding = hPadding;
        this.vPadding = vPadding;
        this.actions = actions;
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
        label = "",
        fontWeight = "Bold",
        font = 18,
        radius = 23,
        contentColour = "#FFFFFF",
        shape = "CircleShape",
        padding = 0,
        shadowPadding = 0,
        borderWidth = 0,
        borderColour = "#FFFFFF",
        // borderShape = { type: "circle", size: 0 },
        // shadowShape = { type: "circle", size: 0 },
        bgColour = "#00A699",
        actions = [{ type: "", deeplink: "" }],
        identifier = "",
        hPadding = 0,
        vPadding = 0,
    }) {
        this.type = type
        this.label = label;
        this.fontWeight = fontWeight;
        this.font = font;
        this.radius = radius;
        this.contentColour = contentColour;
        this.shape = shape;
        this.padding = padding;
        this.shadowPadding = shadowPadding;
        this.borderWidth = borderWidth;
        this.borderColour = borderColour;
        // this.borderShape = borderShape;
        // this.shadowShape = shadowShape;
        this.bgColour = bgColour;
        this.actions = actions;
        this.identifier = identifier;
        this.hPadding = hPadding;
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
        label = "",
        identifier,
        hPadding = 0,
        vPadding = 10,
        padding = 0,
        shadowPadding = 0,
        borderWidth = 0,
        // borderShape = { type: "circle", size: 0 },
        borderColour = "#FFFFFF",
        // shadowShape = { type: "circle", size: 0 },
        bgColour = "#FFFFFF",
        actions = [{}],
        itemNo = 0
    }) {
        this.label = label;
        this.identifier = identifier;
        this.hPadding = hPadding;
        this.vPadding = vPadding;
        this.padding = padding;
        this.shadowPadding = shadowPadding;
        this.borderWidth = borderWidth;
        // this.borderShape = borderShape;
        this.borderColour = borderColour;
        // this.shadowShape = shadowShape;
        this.bgColour = bgColour;
        this.actions = actions;
        this.itemNo = itemNo;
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
        padding = 0,
        shadowPadding = 0,
        borderWidth = 0,
        borderColour = "#FFFFFF",
        // shadowShape = { type: "circle", size: 0 },
        bgColour = "#FFFFFF",
        identifier,
        hPadding = 0,
        vPadding = 0,
        // borderShape = { type: "circle", size: 0 },
        actions = [{}],
        imageSource = 0
    }) {
        this.type = type;
        this.padding = padding;
        this.shadowPadding = shadowPadding;
        this.borderWidth = borderWidth;
        this.borderColour = borderColour;
        // this.shadowShape = shadowShape;
        this.bgColour = bgColour;
        this.identifier = identifier;
        this.hPadding = hPadding;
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
        label = "",
        identifier,
        hPadding = 0,
        vPadding = 0,
        actions = [{}],
        totalScreens = 0,
        // borderShape = { type: "circle", size: 0 },
        currentScreen = 0,
        screenTexts = [
            { label: "BUSINESS NAME" },
            { label: "ADD PRODUCTS" },
            { label: "GST" }
        ],
        inputShape = "Rectangle",
        padding = 0,
        shadowPadding = 0,
        borderWidth = 0,
        borderColour = "#FFFFFF",
        // shadowShape = { type: "circle", size: 0 },
        bgColour = "#FFFFFF"
    }) {
        this.label = label;
        this.identifier = identifier;
        this.hPadding = hPadding;
        this.vPadding = vPadding;
        this.actions = actions;
        this.totalScreens = totalScreens;
        // this.borderShape = borderShape;
        this.currentScreen = currentScreen;
        this.screenTexts = screenTexts;
        this.inputShape = inputShape;
        this.padding = padding;
        this.shadowPadding = shadowPadding;
        this.borderWidth = borderWidth;
        this.borderColour = borderColour;
        // this.shadowShape = shadowShape;
        this.bgColour = bgColour;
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
        contents = [],
        identifier,
        hPadding = 0,
        vPadding = 0,
        actions = [{}],
        padding = 0,
        shadowPadding = 0,
        borderWidth = 0,
        borderColour = "#FFFFFF",
        // borderShape = { type: "circle", size: 0 },
        // shadowShape = { type: "circle", size: 0 },
        bgColour = "#FFFFFF"
    }) {
        this.contents = contents;
        this.identifier = identifier;
        this.hPadding = hPadding;
        this.vPadding = vPadding;
        this.actions = actions;
        this.padding = padding;
        this.shadowPadding = shadowPadding;
        this.borderWidth = borderWidth;
        this.borderColour = borderColour;
        // this.borderShape = borderShape;
        // this.shadowShape = shadowShape;
        this.bgColour = bgColour;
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
        actions = [{}],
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
        this.actions = actions;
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


/* Page */

export class Page {
    constructor(identifier = "", type = "list", contents = [],pageType) {
        this.data = {
            identifier: identifier,
            type: type,
            contents: contents
        };
        this.pageType = pageType;
    }
}


/* 
 const page3 = new Page("page3", "list", []);

*/