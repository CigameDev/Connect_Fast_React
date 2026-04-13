import React, { useEffect, useState } from "react";
import api from "../api.js";
import AddFruitForm from "./AddFruitForm.jsx";
import DeleteFruitForm from "./DeleteFruit.jsx";


const FruitList = () => {
  const [fruits, setFruits] = useState([]);

  const fetchFruits = async () => {
    try {
      const response = await api.get("/fruits");
      setFruits(response.data.fruits);
    } catch (error) {
      console.log("Error adding fruit", error)
    }
  }
  const addFruit = async (fruitName) => {
    try {
      const response = await api.post('/fruits', { name: fruitName });
      const newFruit = response.data;
      // setFruits([...fruits,newFruit]);
      setFruits(prevFruits => [...prevFruits, newFruit]);
    } catch (error) {
      console.error("Error adding fruit", error);
    }
  }

  const deleteFruit = async (fruitName) => {
    try {
      const response = await api.delete(`/fruits/${fruitName}`);
      const deletedData = response.data;
      if (deletedData.error) {
        alert("Khong tim thay ket qua")
      } else {
        setFruits(prevFruits => {
          const index = prevFruits.findIndex(f => f.name === fruitName);
          if (index != -1) {
            const newFruits = [...prevFruits];
            newFruits.splice(index, 1);
            return newFruits;
          }
          return prevFruits;
        });
      }
    } catch (error) {
      console.error("Error delete fruit", error);
    }
  }

  useEffect(() => {
    fetchFruits();
  }, []);

  return (
    <div>

      <h2>Fruit List</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit.name}</li>
        ))}
      </ul>
      <AddFruitForm addFruit={addFruit} />
      {fruits.length > 0 && <DeleteFruitForm deleteFruit={deleteFruit} />}
    </div>
  )
}
export default FruitList