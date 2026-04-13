import React, { useState } from "react";

const DeleteFruitForm = ({ deleteFruit }) => {
  const [fruitName, setFruitName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (fruitName) {
      deleteFruit(fruitName);
      setFruitName("")
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={fruitName}
        onChange={(e) => setFruitName(e.target.value)}
        placeholder="Nhap ten qua muon xoa"
      />
      <button type="submit">Xóa Quả</button>
    </form>
  )


};

export default DeleteFruitForm;