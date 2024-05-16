import React, { useState } from "react";
import { Button, Modal, TextField, Typography, Box } from "@mui/material";
import { grey } from "@mui/material/colors";

const FormModal = ({ open, handleClose,handleSubmit, pagesProps }) => {
  const [pageDetails, setPageDetails] = useState(pagesProps);

  const handleInputChange = (index, field, value) => {
    const updatedPages = [...pageDetails];
    updatedPages[index][field] = value;
    setPageDetails(updatedPages);
  };

  /* const handleSubmit = () => {
    // Handle form submission here

    console.log("isformValid ", isFormValid());

    handleClose();
  }; */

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
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
          maxHeight: "80vh", // Set maximum height to 80% of viewport height
          overflowY: "auto", // Add vertical scroll if content exceeds maxHeight
          bgcolor: "background.paper",
          border: "2px solid #000",
          boxShadow: 24,
          p: 4,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography
          variant="h6"
          component="h2"
          align="center"
          marginBottom={5}
          color={grey}
        >
          Page Order
        </Typography>
        {pageDetails.map((page, index) => (
          <div
            key={index}
            style={{ display: "flex", gap: "16px", marginBottom: "16px" }}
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
            />
          </div>
        ))}
        <Button variant="contained" color="primary" onClick={() => handleSubmit(pageDetails)}>
          Submit
        </Button>
      </Box>
    </Modal>
  );
};

export default FormModal;
