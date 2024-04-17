import React from "react";
import grapesjs from "grapesjs";
import input from "./input";

const InputPlugin = (editor) => {
  // Add custom component to the blocks section
  editor.BlockManager.add("input", {
    id: "input",
    label: "Input",
    category: "Custom",
    content:input(),
  });
};

export default InputPlugin;