// src/pages/FoodList/Listfood.jsx
import React, { useEffect, useState } from "react";

import { fetchFoods } from "../../services/FoodService";

import {deleteFood} from "../../services/FoodService";
import { toast } from "react-toastify";

const Listfood = () => {
  const [foods, setFoods] = useState([]);

  const getFoods = async () => {
    try {
      const response = await fetchFoods();
      setFoods(response);
    } catch (error) {
      console.error("Error fetching foods:", error);
    }
  };

  const deleteById=async(id)=>{

    const response= await deleteFood(id);

    if(response.status===200){

       toast.success("file deleted successfully")

       getFoods();
       
      
    }
    else{
      toast.error("something went wrong while deleting file")
    }
  }

  useEffect(() => {
    getFoods();
  }, []);

  return (
    <div className="container mt-2">
      <h2 className="mb-3">Food List</h2>
      <table className="table table-striped table-hover text-center shadow-lg">
        <thead className="table-white text-dark">
          <tr>
            <th>S.No</th>
            <th>Image</th>
            <th>Name</th>
            <th>Description</th>
            <th>Category</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {foods.map((food, index) => (
            <tr key={food.id}>
              <td>{index+1}</td>
              <td>
                <img
                  src={`http://localhost:8080/images/${food.image}`} // adjust if your backend returns full URL
                  alt={food.name}
                  width={80}
                />
              </td>
              <td>{food.name}</td>
              <td>{food.description}</td>
              <td>{food.category}</td>
              <td>{food.price}</td>
              <td>
                <button className="btn btn-danger" onClick={()=>deleteById(food.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Listfood;
