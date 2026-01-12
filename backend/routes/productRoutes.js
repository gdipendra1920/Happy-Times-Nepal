const express = require("express");
const Product = require("../config/models/Product");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

/* ================= CREATE PRODUCT (ADMIN) ================= */
router.post("/", protect, admin, async (req, res) => {
  console.log("--- New Product Request Received ---");
  console.log("Body:", req.body);

  const { name, description, category, sku, collections, price, sizes, colors, images } = req.body || {};

  // Manual Validation before Mongoose attempt
  if (!name || !description || !category || !sku || !collections) {
    return res.status(400).json({
      message: "Missing required fields: name, description, category, sku, and collections are mandatory.",
      received: { name, description, category, sku, collections }
    });
  }

  try {
    const product = new Product({
      ...req.body,
      user: req.user._id,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    console.error("Mongoose Save Error:", error.message);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

/* ================= GET ALL PRODUCTS (FIXED) ================= */
router.get("/", async (req, res) => {
  try {
    const { collection, category, size, color, gender, minPrice, maxPrice, search, sortBy } = req.query;

    let query = {};
    let sort = { createdAt: -1 };

    if (collection && collection !== "all") query.collections = collection;
    if (category && category !== "all") query.category = category;
    if (gender && gender !== "all") query.gender = gender;
    
    // FIX 1: Handle Color (Allow single string or check if it exists)
    if (color && color !== "all") query.colors = { $in: [color] };

    // FIX 2: Handle Sizes (Split the comma-separated string back into an array)
    if (size && size !== "all") {
      const sizeArray = size.split(","); 
      query.sizes = { $in: sizeArray }; 
    }

    // FIX 3: Price Filtering Logic
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    // ... (Keep your existing sortBy logic) ...
    if (sortBy) {
      switch (sortBy) {
        case "priceAsc": sort = { price: 1 }; break;
        case "priceDesc": sort = { price: -1 }; break;
        case "popularity": sort = { rating: -1 }; break;
        default: sort = { createdAt: -1 };
      }
    }

    const products = await Product.find(query).sort(sort);
    res.json(products);
  } catch (error) {
    console.error("Filter Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});


// @route   GET /api/products/best-seller
// @desc    Retrieve the product with the highest rating
// @access  Public
router.get("/best-seller", async (req, res) => {
  try {
    // Finds the single product with the highest rating (-1 for descending)
    const bestSeller = await Product.findOne().sort({ rating: -1 });

    if (bestSeller) {
      res.json(bestSeller);
    } else {
      // Fixed: Replaced '1' with '{' and '-' with '.'
      res.status(404).json({ message: "No best seller found" });
    }
  } catch (error) {
    // Fixed: Added parentheses for 'error' and corrected the response method
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

/* ================= GET SIMILAR PRODUCTS ================= */
// NOTE: This MUST come before the GET /:id route
router.get("/similar/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Base product not found for similarity search" });
    }

    const query = {
      _id: { $ne: product._id },
      category: product.category,
    };

    if (product.gender) {
      query.gender = product.gender;
    }

    const similarProducts = await Product.find(query)
      .limit(4)
      .select("name price images rating"); // Removed 'slug' as it's not in your current schema

    res.json(similarProducts);
  } catch (error) {
    console.error("Similar products error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// @route   GET /api/products/new-arrivals
// @desc    Retrieve latest 8 products based on Creation date
// @access  Public
router.get("/new-arrivals", async (req, res) => {
  try {
    // Fetch the latest 8 products by sorting createdAt in descending order
    const newArrivals = await Product.find().sort({ createdAt: -1 }).limit(8);
    
    // Return the array of new arrivals as JSON
    res.json(newArrivals);
  } catch (error) {
    console.error(error);
    // Fixed: Added dot notation and ensured consistent JSON error response
    res.status(500).json({ message: "Server Error" });
  }
});

/* ================= GET SINGLE PRODUCT ================= */
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

/* ================= UPDATE PRODUCT (ADMIN) ================= */
router.put("/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const fields = [
      "name", "description", "price", "discountedPrice", "countInStock",
      "category", "brand", "sizes", "colors", "collections",
      "material", "gender", "images", "tags", "dimensions", "sku", "rating"
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    product.isFeatured = req.body.isFeatured ?? product.isFeatured;
    product.isPublished = req.body.isPublished ?? product.isPublished;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

/* ================= DELETE PRODUCT (ADMIN) ================= */
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.deleteOne();
    res.json({ message: "Product removed" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;