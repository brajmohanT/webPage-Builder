/* This method will find the value of a key present inside an object and any nested level */

export function findValueByKey(obj, key) {
  // Check if the object is not null or undefined
  if (obj && typeof obj === "object") {
    // Check if the object has the specified key
    if (key in obj) {
      return obj[key];
    } else {
      // Iterate over the object's keys
      for (let k in obj) {
        // Recursively search through nested objects
        const result = findValueByKey(obj[k], key);
        // If the key is found, return its value
        if (result !== undefined) {
          return result;
        }
      }
    }
  }
  // Key not found or object is not valid
  return undefined;
}

/* 
@input: "2px solid #01a231";
@output: {borderWidth: 2, borderStyle: "solid", borderColor: "#01a231"} */
export function extractBorderProps(border) {
  //if border is undefined,null,empty
  if (!border) {
    return false;
  }
  const [borderWidth, borderStyle, borderColor] = border.split(" ");
  return {
    borderWidth: parseInt(borderWidth), // Parse the borderWidth as an integer
    borderStyle,
    borderColor,
  };
}

/**
 * Extracts the translateX and translateY values from a transform string.
 * @param {string} transformString - The transform string to extract values from.
 * @returns {object} - An object containing the extracted translateX and translateY values.
 *                    If no matches are found, an empty object is returned.
 *
 * sampleInput: "translateX(116px) translateY(152px)"
 * sampleOutput: { translateX: 116, translateY: 152 }
 */

export function extractTranslateValues(transformString) {
  const regex = /translateX\((\d+)px\)\s*translateY\((\d+)px\)/;
  const matches = transformString.match(regex);

  if (matches) {
    const translateX = parseInt(matches[1], 10);
    const translateY = parseInt(matches[2], 10);
    return { translateX, translateY };
  }

  return {};
}

/**
 * Parses a margin string and returns an object with individual margin values.
 * @param {string} marginString - The margin string to parse (e.g. "10px 20px 30px 40px").
 * @returns {object} - An object containing individual margin values.
 *                    - If the margin string is not in the correct format, an empty object is returned.
 */
export function parseMarginString(marginString) {
  const regex = /^(\d+)px\s+(\d+)px\s+(\d+)px\s+(\d+)px$/;
  const matches = marginString.match(regex);

  if (matches) {
    const marginTop = parseInt(matches[1], 10);
    const marginRight = parseInt(matches[2], 10);
    const marginBottom = parseInt(matches[3], 10);
    const marginLeft = parseInt(matches[4], 10);

    return { marginTop, marginRight, marginBottom, marginLeft };
  }

  return {};
}

