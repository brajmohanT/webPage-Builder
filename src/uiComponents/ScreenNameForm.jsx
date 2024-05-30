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


const ScreenNameForm = ({ open, handleClose,handleSubmit }) => {

    /* 
    "flag":"screen_addition",
"application_id":"2",
"screen_name":"testscreen5"
 */
  const [apiParams, setApiParams] = useState({
    screenName : "testscreen909",
    applicationId: "1",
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
          Screen Name Form
        </h2>
        <form className="grid grid-cols-1 sm:grid-cols-3 gap-4 ">
          <TextField
            label="Version"
            value={apiParams.screenName}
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

export default ScreenNameForm;
