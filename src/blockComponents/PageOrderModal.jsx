import React, { useState } from "react";
import { Button, Modal, TextField, Typography, Box } from "@mui/material";
import { grey, red } from "@mui/material/colors";
import {
  MAIN_TXT_COLOR,
  BG_ACCENT_COLOR_1_HEX,
  BG_ACCENT_COLOR_1,
  HOVER_BG_PURPLE_700,
  MAIN_BG,
  MAIN_BORDER_COLOR,
  EDITOR_BG,
} from "../components/common";

const PageOrderModal = ({
  open,
  handleClose,
  handleSubmit,
  pagesProps,
  headerTextProp,
}) => {
  const [pageDetails, setPageDetails] = useState(pagesProps);
  const [headerText, setHeaderText] = useState(headerTextProp);

  const handleInputChange = (index, field, value) => {
    if (field === "headerText") {
      setHeaderText(value);
    } else {
      const updatedPages = [...pageDetails];
      updatedPages[index][field] = value;
      setPageDetails(updatedPages);
    }
  };

  /* const handleSubmit = () => {
    // Handle form submission here

    console.log("isformValid ", isFormValid());

    handleClose();
  }; */

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    maxHeight: "80vh", // Set maximum height to 80% of viewport height
    overflowY: "auto", // Add vertical scroll if content exceeds maxHeight
    boxShadow: 24,
    p: 4,
    display: "flex",
    flexDirection: "column",
  };

  const isFormValid = () => {
    return pageDetails.every((data) => data.pageName.trim() !== "");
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
        className={` w-full  border-2 rounded ${MAIN_BORDER_COLOR} ${MAIN_BG}`}
      >
        <div className="mb-3 text-purple-400 self-center">Page Order</div>
        {pageDetails.map((page, index) => (
          <div
            key={index}
            // style={{ display: "flex", gap: "16px", marginBottom: "14px" }}
            className="flex flex-row gap-4 mb-4"
          >
            <TextField
              label="Index"
              value={page.index}
              onChange={(event) =>
                handleInputChange(index, "index", event.target.value)
              }
              margin="none"
              type="number"
              required
              size="small"
              className={`${EDITOR_BG}`}
            />
            <TextField
              label="Page Number"
              value={page.pageNumber}
              onChange={(event) =>
                handleInputChange(index, "pageNumber", event.target.value)
              }
              margin="none"
              disabled
              type="number"
              size="small"
              className={`${EDITOR_BG}`}
            />
            <TextField
              label={`Page ${page.pageNumber} Name`}
              value={page.pageName}
              onChange={(event) =>
                handleInputChange(index, "pageName", event.target.value)
              }
              fullWidth
              margin="none"
              required
              size="small"
              className={`${EDITOR_BG}`}
            />
          </div>
        ))}

        <TextField
          label={`Header Text`}
          value={headerText}
          onChange={(event) =>
            handleInputChange(107, "headerText", event.target.value)
          }
          fullWidth
          margin="none"
          required
          size="small"
          className={`${EDITOR_BG}`}
        />
        <button
          className={`${BG_ACCENT_COLOR_1} ${HOVER_BG_PURPLE_700} text-white font-bold mt-3 py-2 px-4 rounded-full`}
          onClick={() => handleSubmit(pageDetails, headerText)}
        >
          Submit
        </button>
      </Box>
    </Modal>
  );
};

export default PageOrderModal;
