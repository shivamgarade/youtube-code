const productModel = require("../models/product.model");

async function createProduct(req, res) {
  const {
    image,
    title,
    description,
    price: { amount, currency },
  } = req.body;

  try {
    const product = await productModel.create({
      image,
      title,
      description,
      price: {
        amount,
        currency,
      },
    });

    // at the end will redirect to the client side.
    return res.status(201).json({
      message: "product created successfully",
      product,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

async function getItem(req, res) {
  try {
    const products = await productModel.findOne();
    return res.status(200).json({
      message: "product fetched successfully",
      products,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

module.exports = {
  createProduct,
  getItem,
};
