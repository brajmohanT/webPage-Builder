
import Button from "./Button";

const ButtonPlugin = (editor) => {
  // Add custom component to the blocks section
  editor.BlockManager.add("button1", {
    id: "myCustomBlock1",
    label: "My Custom Block1",
    category: "Custom",
    content: Button,
    traits: {
      action: 'customTrait',
    },

    attributes: {  // Define the default attributes for the block
      action: {  // Define the action attribute
        label: "Action",  // Label for the trait
        name: "action",   // Name of the trait
        placeholder: "Enter action...",  // Placeholder text for the input
      }
    }
  });
};

export default ButtonPlugin;
