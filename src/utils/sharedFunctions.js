

/* This method will find the value of a key present inside an object and any nested level */


export function findValueByKey(obj, key) {
    // Check if the object is not null or undefined
    if (obj && typeof obj === 'object') {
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
       return false 
    }
    const [borderWidth, borderStyle, borderColor] = border.split(' ');
    return {
        borderWidth: parseInt(borderWidth), // Parse the borderWidth as an integer
        borderStyle,
        borderColor
    };
}
