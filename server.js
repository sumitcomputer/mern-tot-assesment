const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

// Get All Products
app.get("/products", async (req, res) => {
    try {
        const response = await axios.get("https://dummyjson.com/products");
        res.json(response.data);
    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch products"
        });
    }
});

// Get Product By ID
app.get("/products/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const response = await axios.get(`https://dummyjson.com/products/${id}`);

        res.json(response.data);

    } catch (error) {

        res.status(404).json({
            message: "Product Not Found"
        });

    }

});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});