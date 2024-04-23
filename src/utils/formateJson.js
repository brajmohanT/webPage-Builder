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
    "name": "Row",
    "droppable": ".gjs-cell",
    "resizable": {
      "tl": 0,
      "tc": 0,
      "tr": 0,
      "cl": 0,
      "cr": 0,
      "bl": 0,
      "br": 0,
      "minDim": 1
    },
    "classes": [
      {
        "name": "gjs-row",
        "private": 1
      }
    ],
    "attributes": {
      "id": "idzv"
    },
    "components": [
      {
        "name": "Cell",
        "draggable": ".gjs-row",
        "resizable": {
          "tl": 0,
          "tc": 0,
          "tr": 0,
          "cl": 0,
          "cr": 1,
          "bl": 0,
          "br": 0,
          "minDim": 1,
          "bc": 0,
          "currentUnit": 1,
          "step": 0.2
        },
        "classes": [
          {
            "name": "gjs-cell",
            "private": 1
          }
        ],
        "attributes": {
          "id": "ih3l"
        },
        "components": [
          {
            "type": "text",
            "attributes": {
              "id": "i21w"
            },
            "components": [
              {
                "tagName": "span",
                "attributes": {
                  "id": "docs-internal-guid-0b8edc8b-7fff-23c3-bff3-983d03e1083b"
                },
                "components": [
                  {
                    "tagName": "span",
                    "type": "text",
                    "attributes": {
                      "id": "ioaz"
                    },
                    "components": [
                      {
                        "type": "textnode",
                        "content": "Sell on IndiaMART for Free"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];

const flattenedJSON = flattenAttributes(htmlJSON);
console.log(flattenedJSON);