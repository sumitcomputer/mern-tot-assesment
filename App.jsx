import { useState } from "react";
import axios from "axios";

function App() {

  const [id, setId] = useState("");
  const [product, setProduct] = useState(null);

  const getProduct = () => {

    if (id === "") {
      alert("Please Enter Product ID");
      return;
    }

    axios
      .get(`http://localhost:5000/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.log(error);
        alert("Product Not Found");
        setProduct(null);
      });

  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>

      <h1>Search Product By ID</h1>

      <input
        type="number"
        placeholder="Enter Product ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
        style={{
          padding: "10px",
          width: "200px",
          marginRight: "10px"
        }}
      />

      <button onClick={getProduct}>
        Search
      </button>

      <hr />

      {
        product && (

          <div
            style={{
              width: "350px",
              margin: "20px auto",
              border: "1px solid gray",
              padding: "20px",
              borderRadius: "10px"
            }}
          >

            <img
              src={product.thumbnail}
              alt={product.title}
              width="200"
            />

            <h2>{product.title}</h2>

            <h3>Price : ${product.price}</h3>

            <p>{product.description}</p>

            <p><b>Category :</b> {product.category}</p>

            <p><b>Rating :</b> ⭐ {product.rating}</p>

          </div>

        )
      }

    </div>
  );
}

export default App;