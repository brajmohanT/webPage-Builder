import axios from "axios";

export const postData = async (UIObject) => {
  try {

    const requestHeaders = {
      //   "x-forwarded-for": "12345",
      //   "access-allow-origin": "http://localhost:51"
      "content-type": "application/json",
    };

    // Axios request configuration
    const axiosConfig = {
      method: "post",
      url: "/apps/sdui_write/",
      headers: requestHeaders,
      data: body(UIObject),
    };
      const finalUIObjStringified = JSON.stringify(UIObject);
    // console.log("UI Obj before escaping::", finalUIObjStringified);

    const escapUI = JSON.stringify(JSON.parse(finalUIObjStringified)).replace(
      /[\u007F-\uFFFF]/g,
      (c) => "\\u" + ("0000" + c.charCodeAt(0).toString(16)).slice(-4)
    );

    console.log("UI Obj After escaping::", escapUI);

    const response = await axios(axiosConfig);
    console.log("Post request Response:", response.data);
    return response;
  } catch (error) {
    console.error("Error creating post request:", error);
    return false;
  }
};

function body(UIObject) {

  const finalUIObjStringified = JSON.stringify(UIObject);

  return {
    AK: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI4NDg1NiIsImZ1biI6IjAiLCJleHAiOjE3MTYwMTI2NDEsImlhdCI6MTcxNTkyNjI0MSwiaXNzIjoiRU1QTE9ZRUUifQ.AB8CBC8JpnCE6NLEvlTNpLJzqnsmoU5OqjbTPHkx42Q",
    emp_id: "84856",
    modid: "gladmin",
    flag: "template_addition",
    application_id: "1",
    screen_id: "6",
    app_version: "12.3.3",
    lwst_sup_vrsn: "501",
    hgst_sup_vrsn: "502",
    default_ui: JSON.stringify(JSON.parse(finalUIObjStringified)).replace(
      /[\u007F-\uFFFF]/g,
      (c) => "\\u" + ("0000" + c.charCodeAt(0).toString(16)).slice(-4)
    ),
    user_type: "free-seller",
  };
}
