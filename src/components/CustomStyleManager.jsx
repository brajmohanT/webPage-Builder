import * as React from "react";
import { mdiMenuDown } from "@mdi/js";
import Icon from "@mdi/react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import { MAIN_BG_COLOR, TEXT_BASE, TEXT_XS, TEXT_S } from "./common";
import StylePropertyField from "./StylePropertyField";

const accordionIcon = <Icon path={mdiMenuDown} size={0.7} />;

export default function CustomStyleManager({ sectors }) {
  return (
    <div className="gjs-custom-style-manager text-left">
      {sectors.map((sector) => (
        <Accordion key={sector.getId()} disableGutters>
          <AccordionSummary
            className={`!bg-zinc-800 ${TEXT_S}`}
            expandIcon={accordionIcon}
            sx={{
              height: "32px", // Adjust the height as needed
              minHeight: "32px", // Ensures the height does not shrink
            }}
          >
            {sector.getName()}
          </AccordionSummary>
          <AccordionDetails
            className={`${MAIN_BG_COLOR} flex flex-wrap ${TEXT_XS}`}
          >
            {sector.getProperties().map((prop) => (
              <StylePropertyField
                key={prop.getId()}
                prop={prop}
                className={`${TEXT_XS}`}
              />
            ))}
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
