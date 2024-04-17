import React from "react";
import grapesjs from "grapesjs";
import Button from "./Button";

const ButtonPlugin = (editor) => {
  // Add custom component to the blocks section
  editor.BlockManager.add("button", {
    id: "button",
    label: "Button",
    category: "Custom",
    content:Button("Next"),
    style: { backgroundColor: '#0aa699' },
  });
};

export default ButtonPlugin;
