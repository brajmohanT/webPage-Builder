import axios from "axios";

// Function to fetch data using Axios
export const fetchData = async () => {
  try {
    const response = await axios.get("https://dummyjson.com/products");
    console.log(response.data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

export const postData = async (UIObject) => {
  try {
    /* const response = await axios.post("https://dummyjson.com/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "BMW Pencil",
        //other products
      }),
    }); */

    const requestHeaders = {
      "x-forwarded-for": "12345",
    };

    // Axios request configuration
    const axiosConfig = {
      method: "post",
      url: "http://dev-service.intermesh.net/apps/sdui_write/", 
      headers: requestHeaders,
      data: JSON.stringify(body(UIObject)),
    };

    const response = await await axios(axiosConfig);

    console.log("Post created:", response.data);
  } catch (error) {
    console.error("Error creating post:", error);
  }
};

function body(UIObject) {
  return {
    AK: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI4NDg1NiIsImZ1biI6IjAiLCJleHAiOjE3MTQxMjQ4NDUsImlhdCI6MTcxNDAzODQ0NSwiaXNzIjoiRU1QTE9ZRUUifQ.4qFZEs4j0s1o8fGVFPlxUv_ZzAAVnt2Wb3StVP3C1F8",
    emp_id: "84856",
    modid: "gladmin",
    flag: "template_addition",
    application_id: "1",
    screen_id: "6",
    app_version: "12.3.3",
    lwst_sup_vrsn: "501",
    hgst_sup_vrsn: "502",
    user_type: "free-seller",

    default_ui: JSON.stringify(JSON.parse(UIObject)).replace(
      /[\u007F-\uFFFF]/g,
      (c) => "\\u" + ("0000" + c.charCodeAt(0).toString(16)).slice(-4)
    ),
  };
}
