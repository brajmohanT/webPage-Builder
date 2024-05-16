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
    /*   const finalUIObjStringified = JSON.stringify(UIObject);
    // console.log("UI Obj before escaping::", finalUIObjStringified);

    const escapUI = JSON.stringify(JSON.parse(finalUIObjStringified)).replace(
      /[\u007F-\uFFFF]/g,
      (c) => "\\u" + ("0000" + c.charCodeAt(0).toString(16)).slice(-4)
    );

    console.log("UI Obj After escaping::", escapUI); */

    const response = await axios(axiosConfig);
    console.log("Post request Response:", response.data);
    return response;
  } catch (error) {
    console.error("Error creating post request:", error);
    return false;
  }
};

function body(UIObject) {
  /* const finalUIObj = {
    version: "1",
    page1: UIObject,
  }; */

  const finalUIObjStringified = JSON.stringify(UIObject);

  console.log("FinalUIObj", finalUIObjStringified);

  return {
    AK: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI4NDg1NiIsImZ1biI6IjAiLCJleHAiOjE3MTU4ODYwMjksImlhdCI6MTcxNTc5OTYyOSwiaXNzIjoiRU1QTE9ZRUUifQ.4D8Yxlwoudcebap6etlAtjR9LpRl3k1gv_SwFhLsRg8",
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
