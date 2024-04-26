import axios from "axios";



const [data, setData] = useState([]);

// Function to fetch data using Axios
export const fetchData = async () => {
  try {
    const response = await axios.get("https://dummyjson.com/products");
    console.log(response.data);

  } catch (error) {
    console.error("Error fetching data:", error);
  }
};


export const postData = async (json) => {


    try {
      const response = await axios.post('https://dummyjson.com/products/add', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'BMW Pencil',
    /* other product data */
  })
})
      console.log("Post created:", response.data);
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

