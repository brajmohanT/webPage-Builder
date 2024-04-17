import { Box, Modal, Typography, IconButton } from "@mui/material";
import { mdiClose } from "@mdi/js"; // Import close icon from @mdi/js

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "80%",
  maxHeight: "80%",
  overflow: "auto",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

export const ShowJSON = (editor) => {
  const componentsJson = JSON.stringify(editor.getComponents(), null, 2);

  editor.Modal.setTitle("Components JSON")
    .setContent(
      `<Modal open={true} onClose={() => editor.Modal.close()}>
        <Box sx={modalStyle}>
          <Typography variant="h6" component="h2" gutterBottom>
            Components JSON
            <IconButton
              aria-label="close"
              onClick={() => editor.Modal.close()}
              sx={{
                position: "absolute",
                right: 8,
                top: 8,
                color: (theme) => theme.palette.grey[500],
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d={mdiClose} />
              </svg>
            </IconButton>
          </Typography>
          <>RAM</>
        </Box>
      </Modal>`
    )
    .open();
};
