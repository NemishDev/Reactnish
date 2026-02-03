import React, { useState, useContext } from "react";
import { ProductContext } from "../Utils/Context";
import { nanoid } from "nanoid";
import { useNavigate } from "react-router-dom";
const Create = () => {
  const navigate = useNavigate;
  const [products, setproducts] = useContext(ProductContext);
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const AddProductHandler = (e) => {
    e.preventDefault();

    if(title.trim().length < 5  ||
     image.trim().length  < 5 ||
      category.trim().length < 5  ||
       price.trim().length  < 1 ||
        description.trim().length < 5 
       ) {
      alert("Each and every inutput has atleast 4 characters");
      return;
    }

    const product = {
      id:nanoid(),
      title,
      image,
      category,
      price,
      description,
    };
   
     setproducts([...products, product]);
   
     localStorage.setItem(
      "products",
      JSON.stringify([...products, product])
     );
     navigate("/");
  };

  return (
    <form
      onSubmit={AddProductHandler}
      className="flex flex-col items-center p-[5%] w-screen h-screen"
    >
      <h1 className="text-2xl font-semibold mb-6">Add New Product</h1>

      <input
        type="text"
        placeholder="image link"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        className="border w-[60%] p-3 mb-3"
      />

      <input
        type="text"
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border w-[60%] p-3 mb-3"
      />

      <input
        type="text"
        placeholder="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border w-[60%] p-3 mb-3"
      />

      <input
        type="number"
        placeholder="price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="border w-[60%] p-3 mb-3"
      />

      <textarea
        placeholder="enter product description here..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border w-[60%] p-3 h-[150px]"
      ></textarea>

      {/* Add New Product Button */}
      <button
        type="submit"
        className="mt-6 px-6 py-2 border rounded text-sm font-medium"
      >
        Add New Product
      </button>
    </form>
  );
};

export default Create;