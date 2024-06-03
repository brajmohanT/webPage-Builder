import React, { useState } from "react";
import {
  MAIN_BG,
  EDITOR_BG,
  ROUND_BORDER_COLOR,
  HOVER_BG_ZINC_800,
  MAIN_TXT_COLOR,
  MAIN_BORDER_COLOR,
} from "../components/common";
import {
  mdiAccessPointMinus,
  mdiAccountCard,
  mdiFaceAgent,
  mdiLogout,
  mdiOrderAlphabeticalDescending,
  mdiUploadCircle,
  mdiFormTextbox,
  mdiCellphoneSettings
} from "@mdi/js";
import Icon from "@mdi/react";
import APIParamModal from "./APIParamModal";
import PageOrderModal from "../blockComponents/PageOrderModal";
import ScreenNameForm from "./ScreenNameForm";
import ScreenNameAndIdsModal from "./ScreenNameAndIdsModal";

const SettingsDropdown = ({
  isOpen,
  handlePageOrderFormSubmit,
  pageOrderProp,
  handleAPIParamFormSubmit,
  paramsProp,
  headerText,
  uiObjectProp,
  handleScreenNameFormSubmit,
  screenNameswithIds
}) => {
  const [openPageOrderForm, setOpenPageOrderForm] = useState(false);
  const [openAPIParamForm, setOpenAPIParamForm] = useState(false);
  const [openScreenNameForm, setOpenScreenNameForm] = useState(false);
  const [OpenScreenNameAndIdsModal, setOpenScreenNameAndIdsModal] = useState(false);

  const handlePageOrderFormOpen = () => setOpenPageOrderForm(true);
  const handlePageOrderFormClose = () => setOpenPageOrderForm(false);

  const handleAPIParamFormOpen = () => setOpenAPIParamForm(true);
  const handleAPIParamFormClose = () => setOpenAPIParamForm(false);
  
  const handleScreenNameFormOpen = () => setOpenScreenNameForm(true);
  const handleScreenNameFormClose = () => setOpenScreenNameForm(false);
  
  const handleScreenNameAndIdsModalOpen = () => setOpenScreenNameAndIdsModal(true);
  const handleScreenNameAndIdsModalClose = () => setOpenScreenNameAndIdsModal(false);

  const pageOrderSubmitBtnClicked = (pageOrder, headerText) => {
    setOpenPageOrderForm(false);
    handlePageOrderFormSubmit(pageOrder, headerText);
  };

  const APIParamFormSubmitBtnClicked = (apiParams) => {
    setOpenAPIParamForm(false);
    handleAPIParamFormSubmit(apiParams);
  }; 
  
  const ScreenNameFormSubmitBtnClicked = (apiParams) => {
    setOpenScreenNameForm(false);
    handleScreenNameFormSubmit(apiParams);
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className={`origin-top-right absolute right-40 top-12 z-10 w-48 rounded-md shadow-lg ${MAIN_BG} ${ROUND_BORDER_COLOR} ring-1 ring-zinc-300 ring-opacity-5 focus:outline-none`}
        role="menu"
        aria-orientation="vertical"
        aria-labelledby="options-menu"
      >
        <div className="py-0" role="none">
          <button
            onClick={handlePageOrderFormOpen}
            className={`${MAIN_TXT_COLOR} border ${MAIN_BORDER_COLOR} block w-full text-left px-4 py-1.5 text-sm ${HOVER_BG_ZINC_800} flex items-center space-x-2`}
            role="menuitem"
          >
            <Icon path={mdiOrderAlphabeticalDescending } size={0.7} />
            <span>Page Order</span>
          </button>
          <button
            onClick={handleAPIParamFormOpen}
            href="#"
            className={`${MAIN_TXT_COLOR} border ${MAIN_BORDER_COLOR} block w-full text-left px-4 py-1.5 text-sm ${HOVER_BG_ZINC_800} flex items-center space-x-2`}
            role="menuitem"
          >
            <Icon path={mdiUploadCircle} size={0.7} />
            <span>UPload JSON</span>
          </button>
          <button
            onClick={handleScreenNameFormOpen}
            href="#"
            className={`${MAIN_TXT_COLOR} border ${MAIN_BORDER_COLOR} block w-full text-left px-4 py-1.5 text-sm ${HOVER_BG_ZINC_800} flex items-center space-x-2`}
            role="menuitem"
          >
            <Icon path={mdiFormTextbox} size={0.7} />
            <span>Set Screen Name</span>
          </button>

          <button
            onClick={handleScreenNameAndIdsModalOpen}
            className={`${MAIN_TXT_COLOR} border ${MAIN_BORDER_COLOR} block w-full text-left px-4 py-1.5 text-sm ${HOVER_BG_ZINC_800} flex items-center space-x-2`}
            role="menuitem"
          >
            <Icon path={mdiCellphoneSettings} size={0.7} />
            <span>Screen Name/Ids</span>
          </button>

          <form method="POST" action="#" role="none">
            <button
              type="submit"
              className={`${MAIN_TXT_COLOR} border ${MAIN_BORDER_COLOR} block w-full text-left px-4 py-1.5 text-sm ${HOVER_BG_ZINC_800} flex items-center space-x-2`}
              role="menuitem"
            >
              <Icon path={mdiLogout} size={0.7} />
              <span>Logout</span>
            </button>
          </form>
        </div>
      </div>
      <APIParamModal
        open={openAPIParamForm}
        handleClose={handleAPIParamFormClose}
        handleSubmit={APIParamFormSubmitBtnClicked}
        uiObjectProp = {uiObjectProp}
      />

      <PageOrderModal
        open={openPageOrderForm}
        handleClose={handlePageOrderFormClose}
        handleSubmit={pageOrderSubmitBtnClicked}
        pagesProps={pageOrderProp}
        headerTextProp={headerText}
      />

      <ScreenNameForm
        open={openScreenNameForm}
        handleClose={handleScreenNameFormClose}
        handleSubmit={ScreenNameFormSubmitBtnClicked}
      />
      <ScreenNameAndIdsModal
        open={OpenScreenNameAndIdsModal}
        handleClose={handleScreenNameAndIdsModalClose}
        data = {screenNameswithIds}
      />
    </>
  );
};

export default SettingsDropdown;
