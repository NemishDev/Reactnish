import axios from "./Axios";
import React, { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

const Context = (props) => {
  const [products, setproducts] = useState(JSON.parse(localStorage.getItem("products")) || null
);

//   const getproducts = async () => {
//     try {
//       const { data } = await axios.get("/products");
//       setproducts(data);
      
//     } catch (error) {
//       console.log("ERROR:", error);
//     }
//   };

//   useEffect(() => {
//     getproducts();
//   }, []);

//   useEffect(() => {
//   console.log(products); // ✅ THIS GIVES YOUR SCREENSHOT OUTPUT
// }, [products]);

  return (
    <ProductContext.Provider value={[products, setproducts]}>
      {props.children}
    </ProductContext.Provider>
  );
};

export default Context;
