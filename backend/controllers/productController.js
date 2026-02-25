import cloudinary from "../config/cloudinary.js";
import productModel from "../models/productmodel.js";

const addProduct = async (req, res) => {
  try {
    
    const {
      name,
      description,
      price,
      Category,
      subCategory,
      sizes,
      bestsellar
    } = req.body;
    console.log("BODY:", req.body);

    let imagesUrl = []
    try{
    const images = req.files;
      imagesUrl = await Promise.all(
        images.map(async (item) => {
          let result = await cloudinary.uploader.upload(item.path, {
            resource_type: "image",
          });
          return result.secure_url;
        }),
      );
  
    } catch (err) {
      console.log("cloudinary error", err);
    }

    const productData = {
      name,
      description,
      price: Number(price),
      Category,
      subCategory,
      sizes: JSON.parse(sizes),
      bestsellar: bestsellar === "true" ? true : false,
      image: imagesUrl,
      date: Date.now(),
    };

    const product = new productModel(productData);
    await product.save();
    res.json({ success: true, message: "product added" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({ success: true, products });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const removeProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, messge: "product removed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await productModel.findById(productId);
    res.json({ success: true, product });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { listProducts, addProduct, removeProduct, singleProduct };
