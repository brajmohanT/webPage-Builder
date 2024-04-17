import React from "react";
import grapesjs from "grapesjs";
import ProgressBar from "./ProgressBar";

const ProgressBarPlugin = (editor) => {
  // Add custom component to the blocks section
  editor.BlockManager.add("progress-bar", {
    id: "progress-bar",
    label: "Progress Bar",
    category: "Custom",
    content:ProgressBar()
    
  });
};

export default ProgressBarPlugin;
