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


const ScreenNameAndIdsModal = ({ open, handleClose,data }) => {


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
         Screen Names With IDs
        </h2>
        <TextareaAutosize
              id="screenNamewithId"
              label="Screen names"
              value={JSON.stringify(data)}
            //   onChange={(e) => handleInputChange("uiJSON", e.target.value)}
              className={`mt-1 block w-full p-2 ${EDITOR_BG} border ${MAIN_BORDER_COLOR} ${MAIN_TXT_COLOR} rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm`}
              minRows={10}
              maxRows={12}
            />
      </Box>
    </Modal>
  );
};

export default ScreenNameAndIdsModal;
