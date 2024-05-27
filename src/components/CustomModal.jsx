import React from "react";
import { mdiClose } from "@mdi/js";
import Icon from "@mdi/react";
import Box from "@mui/material/Box";
import Fade from "@mui/material/Fade";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import { MAIN_BG, MAIN_TXT_COLOR, cx,EDITOR_BG,MAIN_BORDER_COLOR } from "./common";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 900,
  boxShadow: 24,
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  maxHeight: "90vh",
  p: 2,
};

export default function CustomModal({ children, title, close, ...props }) {
  return (
    <Modal onClose={close} {...props}>
      <Fade in={props.open}>
        <Box sx={style} className={cx(MAIN_BG, MAIN_TXT_COLOR, "rounded", "border-2", MAIN_BORDER_COLOR)}>
          <div className="flex pb-3">
            <div className="flex-grow text-lg">{title}</div>
            <div onClick={close} className="cursor-pointer">
              <Icon size={1} path={mdiClose} />
            </div>
          </div>
          <div className={`flex-grow overflow-y-auto p-2 ${EDITOR_BG} border ${MAIN_BORDER_COLOR}`}>{children}</div>
        </Box>
      </Fade>
    </Modal>
  );
}
