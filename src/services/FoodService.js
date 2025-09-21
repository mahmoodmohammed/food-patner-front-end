
import axios from "axios";

export const addfood = async (foodData, image) => {


  const formData = new FormData();
  formData.append("food", JSON.stringify(foodData));
  formData.append("file", image);

  try {
    const response = await axios.post("http://localhost:8080/api/foods", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response; // ✅ full response
  } catch (error) {
    console.error("Error while calling addfood API:", error);
    throw error;
  }
};


export const fetchFoods = async () => {
  try {
    const response = await axios.get("http://localhost:8080/api/foods");
    return response.data; // make sure backend returns array
  } catch (error) {
    console.error("Error fetching foods:", error);
    throw error;
  }
};

export const deleteFood=async(id)=>{

    try{
       const response=await axios.delete("http://localhost:8080/api/foods"+"/"+id);

       return response;
    }catch(error){
        console.log("error while deleting file")
        throw error;
    }

}

