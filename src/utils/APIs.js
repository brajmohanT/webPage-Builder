import axios from "axios";

export const postData = async (apiParamsObj) => {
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
      data: body(apiParamsObj),
    };

    const finalUIObjStringified = JSON.stringify(apiParamsObj.uiJSON);
    // console.log("UI Obj before escaping::", finalUIObjStringified);

    const escapUI = JSON.stringify(JSON.parse(finalUIObjStringified)).replace(
      /[\u007F-\uFFFF]/g,
      (c) => "\\u" + ("0000" + c.charCodeAt(0).toString(16)).slice(-4)
    );

    // console.log("UI Obj After escaping::", escapUI);
    // console.log("data default ui::", axiosConfig.data.default_ui);
    console.log("AxiosConfig::", axiosConfig);

    const response = await axios(axiosConfig);
    console.log("Post request Response:", response.data);
    return response;
  } catch (error) {
    console.error("Error creating post request:", error);
    return false;
  }
};

function body(apiParamsObj) {
  /*  apiParamsObj= {  version: "1",
    applicationId: "1",
    appVersion: "12.3.3",
    lowestSupportedVersion: "501",
    highestSupportedVersion: "502",
    screenId: "6",
    uiJSON: JSON.stringify(uiObjectProp)//string
} */

  const finalUIObjStringified = JSON.stringify(apiParamsObj.uiJSON.trim());

  return {
    AK: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI4NDg1NiIsImZ1biI6IjAiLCJleHAiOjE3MTY5NjQwNzAsImlhdCI6MTcxNjg3NzY3MCwiaXNzIjoiRU1QTE9ZRUUifQ.4xFHrczLE5lYDxavpPUJ49LGlZuDLMYBEajx-yS99jE",
    emp_id: "84856",
    modid: "gladmin",
    flag: "template_addition",
    application_id: apiParamsObj.applicationId,
    screen_id: apiParamsObj.screenId,
    app_version: apiParamsObj.appVersion,
    lwst_sup_vrsn: apiParamsObj.lowestSupportedVersion,
    hgst_sup_vrsn: apiParamsObj.highestSupportedVersion,
    default_ui: JSON.stringify(JSON.parse(finalUIObjStringified)).replace(
      /[\u007F-\uFFFF]/g,
      (c) => "\\u" + ("0000" + c.charCodeAt(0).toString(16)).slice(-4)
    ),
    user_type: "free-seller",
  };
}

export const saveScreenName = async (apiParamsObj) => {
  try {
    const requestHeaders = {
      "content-type": "application/json",
    };

    // Axios request configuration
    const axiosConfig = {
      method: "post",
      url: "/apps/sdui_write/",
      headers: requestHeaders,
      data: bodyScreenNameApi(apiParamsObj),
    };

    console.log("AxiosConfig::", axiosConfig);

    const response = await axios(axiosConfig);
    console.log("Screen Add request Response:", response.data);
    return response;
  } catch (error) {
    console.error("Error creating post request:", error);
    return false;
  }
};

function bodyScreenNameApi(apiParamsObj) {
  return {
    AK: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI4NDg1NiIsImZ1biI6IjAiLCJleHAiOjE3MTcxNTQwNTAsImlhdCI6MTcxNzA2NzY1MCwiaXNzIjoiRU1QTE9ZRUUifQ.E3H7nRsafDHYQCvCwbjM4_02sGlkdGjH5-I8BwI5DYw",
    emp_id: "84856",
    modid: "gladmin",

    flag: "screen_addition",
    application_id: apiParamsObj.applicationId,
    screen_name: apiParamsObj.screenName,
  };
}

export const getScreenNamesWithIds = async () => {
  try {
   /*  const requestHeaders = {
      "content-type": "application/json",
    }; */

      //HOST: "http://dev-users.imutils.com/wservce", 
    

    const  params ={
        AK: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI4NDg1NiIsImZ1biI6IjAiLCJleHAiOjE3MTc0NDA3MjQsImlhdCI6MTcxNzM1NDMyNCwiaXNzIjoiRU1QTE9ZRUUifQ.ILqC9inRwtRjsI0NJNvOF_FuPGLXiiilMH8uPI1X588",
        emp_id: "84856",
        modid: "gladmin",
        application_id: "1",
      }

    const  url=`/apps/sdui_screen_read/?AK=${params.AK}&emp_id=${params.emp_id}&modid=${params.modid}&application_id=${params.application_id}`

    // Axios request configuration
    const axiosConfig = {
      method: "get",
      // headers: requestHeaders,
     url :url
    };

    console.log("AxiosConfig::", axiosConfig);

    const response = await axios(axiosConfig);
    console.log("Screen Add request Response:", response.data);
    return response;
  } catch (error) {
    console.error("Error creating post request:", error);
    return false;
  }
};

