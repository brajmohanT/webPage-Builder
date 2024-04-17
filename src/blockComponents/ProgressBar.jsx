import { css } from "@emotion/react";

const ProgressBar = () => {
  const type = "progressBar";
  const label = "Next";
  const inputShape = "circle";
  const currentScreen = 2;
  const identifier = "primary_list_item_0";
  const screenTexts = [
    { label: "BUSINESS NAME" },
    { label: "ADD PRODCUTS" },
    { label: "GST" },
  ];
  const vPadding = 0;

  return (
    <div >
      <div >{label}</div>
      <div >
        {screenTexts.map((screen, index) => (
          <div
            key={index}
            
          >
            {screen.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
