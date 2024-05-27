import React, { useState } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import {
  MAIN_BORDER_COLOR,
  EDITOR_BG,
  MAIN_TXT_COLOR,
  MAIN_BG,
} from "../components/common";
import { TextareaAutosize } from "@mui/material";

const uiJSON1 = [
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

const APIParamModal = ({ open, handleClose,handleSubmit, uiObjectProp }) => {
  const [apiParams, setApiParams] = useState({
    version: "1",
    applicationId: "1",
    appVersion: "12.3.3",
    lowestSupportedVersion: "501",
    highestSupportedVersion: "502",
    screenId: "6",
    uiJSON: JSON.stringify(uiObjectProp),
  });

  const handleInputChange = (field, value) => {
    setApiParams((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const style = {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    maxHeight: "85vh",
    overflow: "auto",
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 2,
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="form-modal-title"
      aria-describedby="form-modal-description"
    >
      <Box
        sx={style}
        className={` w-full max-w-4xl  border-2 rounded ${MAIN_BORDER_COLOR} ${MAIN_BG}`}
      >
        <h2 className="text-xl font-bold mb-4 text-center text-zinc-300">
          API Params
        </h2>
        <form className="grid grid-cols-1 sm:grid-cols-3 gap-4 ">
          <TextField
            label="Version"
            value={apiParams.version}
            onChange={(e) => handleInputChange("version", e.target.value)}
            className={`w-full ${EDITOR_BG}`}
            size="small"
            required
          />
          <TextField
            label="Application Id"
            value={apiParams.applicationId}
            onChange={(e) => handleInputChange("applicationId", e.target.value)}
            className={`w-full ${EDITOR_BG}`}
            size="small"
            required
          />
          <TextField
            label="App Version"
            value={apiParams.appVersion}
            onChange={(e) => handleInputChange("appVersion", e.target.value)}
            className={`w-full ${EDITOR_BG}`}
            size="small"
            required
          />
          <TextField
            label="Lowest Supported Version"
            value={apiParams.lowestSupportedVersion}
            onChange={(e) =>
              handleInputChange("lowestSupportedVersion", e.target.value)
            }
            className={`w-full ${EDITOR_BG}`}
            size="small"
            required
          />
          <TextField
            label="Highest Supported Version"
            value={apiParams.highestSupportedVersion}
            onChange={(e) =>
              handleInputChange("highestSupportedVersion", e.target.value)
            }
            className={`w-full ${EDITOR_BG}`}
            size="small"
            required
          />
          <TextField
            label="Screen Id"
            value={apiParams.screenId}
            onChange={(e) =>
              handleInputChange("screenId", e.target.value)
            }
            className={`w-full ${EDITOR_BG}`}
            size="small"
            required
          />

          <div className="col-span-1 sm:col-span-3">
            <label
              htmlFor="uiJSON"
              className="block text-sm font-medium text-gray-300"
            >
              UI JSON
            </label>
            <TextareaAutosize
              id="uiJSON"
              label="UI JSON"
              value={apiParams.uiJSON}
              onChange={(e) => handleInputChange("uiJSON", e.target.value)}
              className={`mt-1 block w-full p-2 ${EDITOR_BG} border ${MAIN_BORDER_COLOR} ${MAIN_TXT_COLOR} rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm`}
              minRows={10}
              maxRows={12}
            />
          </div>
        </form>
        <div className="flex justify-end mt-4">
          <button
            type="button"
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-full"
            onClick={() => handleSubmit(apiParams)}
          >
            Submit
          </button>
        </div>
      </Box>
    </Modal>
  );
};

export default APIParamModal;
