import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import ProductGrid from "./ProductGrid";

import {
  fetchProductDetails,
  fetchSimilarProducts,
} from "../../redux/slices/productSlice";

import { addToCart } from "../../redux/slices/cartSlice";

const colorMap = {
  Red: "red",
  Green: "green",
  Black: "black",
  "Milk White": "#f5f5f5",
};

const ProductDetail = ({ productId: propProductId }) => {
  const { id: urlId } = useParams();
  const dispatch = useDispatch();
  
  // ✅ Derived ID: Prioritize prop, fallback to URL params
  const currentProductId = propProductId || urlId;

  const { selectedProduct, loading, error, similarProducts } = useSelector(
    (state) => state.products
  );

  const { guestId, user } = useSelector((state) => state.auth);

  const [mainImage, setMainImage] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  /* =======================
     Fetch Product Data
     ======================= */
  useEffect(() => {
    if (currentProductId) {
      dispatch(fetchProductDetails(currentProductId));
      dispatch(fetchSimilarProducts(currentProductId));
    }
  }, [dispatch, currentProductId]);

  /* =======================
     Initialize Main Image
     ======================= */
  useEffect(() => {
    if (selectedProduct?.images?.length > 0) {
      setMainImage(selectedProduct.images[0]);
    }
  }, [selectedProduct]);

  /* =======================
     Handlers
     ======================= */
  const handleQuantityChange = (action) => {
    if (action === "plus") setQuantity((prev) => prev + 1);
    if (action === "minus" && quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast.error("Please select size and color first");
      return;
    }

    setIsButtonDisabled(true);

    // ✅ Enhanced Payload for better Backend communication
    const cartPayload = {
      productId: currentProductId,
      quantity,
      size: selectedSize,
      color: selectedColor,
      guestId: guestId || localStorage.getItem("guestId"), 
      userId: user?._id || user?.id,
    };

    dispatch(addToCart(cartPayload))
      .unwrap()
      .then(() => {
        toast.success("Product added to cart!", {
          description: `${selectedProduct.name} (${selectedSize}) added.`,
          duration: 2000,
        });
      })
      .catch((err) => {
        console.error("Add to Cart Failed:", err);
        toast.error(err?.message || "Could not add to cart. Please try again.");
      })
      .finally(() => {
        setIsButtonDisabled(false);
      });
  };

  /* =======================
     Guards
     ======================= */
  if (loading) return <div className="flex justify-center p-20"><strong>Loading product details...</strong></div>;
  if (error) return <div className="text-center p-20 text-red-500">Error: {error}</div>;
  if (!selectedProduct || !mainImage) return null;

  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-sm">
        <div className="flex flex-col md:flex-row gap-10">
          
          {/* Image Gallery */}
          <div className="flex flex-col md:flex-row gap-6 md:w-1/2">
            <div className="hidden md:flex flex-col space-y-4">
              {selectedProduct.images.map((image, index) => (
                <img
                  key={index}
                  src={image.url}
                  alt="Thumbnail"
                  onClick={() => setMainImage(image)}
                  className={`w-20 h-20 object-cover rounded cursor-pointer border-2 transition ${
                    mainImage.url === image.url ? "border-black" : "border-transparent"
                  }`}
                />
              ))}
            </div>

            <div className="flex-1">
              <img
                src={mainImage.url}
                alt={selectedProduct.name}
                className="w-full h-[500px] object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{selectedProduct.name}</h1>
            
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-bold text-black">Rs. {selectedProduct.price}</span>
              {selectedProduct.originalPrice && (
                <span className="text-gray-400 line-through text-lg">Rs. {selectedProduct.originalPrice}</span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">{selectedProduct.description}</p>

            {/* Selection UI */}
            <div className="space-y-6 mb-8">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-3">Select Size</h4>
                <div className="flex gap-2 flex-wrap">
                  {selectedProduct.sizes?.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[50px] py-2 px-4 border rounded font-medium transition ${
                        selectedSize === size ? "bg-black text-white" : "bg-white text-black hover:bg-gray-50"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-3">Select Color</h4>
                <div className="flex gap-3">
                  {selectedProduct.colors?.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      style={{ backgroundColor: colorMap[color] || color }}
                      className={`w-10 h-10 rounded-full border-2 transition ${
                        selectedColor === color ? "ring-2 ring-offset-2 ring-black border-white" : "border-gray-200"
                      }`}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-3">Quantity</h4>
                <div className="inline-flex items-center border rounded-md">
                  <button onClick={() => handleQuantityChange("minus")} className="p-3 hover:bg-gray-100 font-bold">−</button>
                  <span className="px-6 font-semibold">{quantity}</span>
                  <button onClick={() => handleQuantityChange("plus")} className="p-3 hover:bg-gray-100 font-bold">+</button>
                </div>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isButtonDisabled}
              className={`w-full py-4 rounded-full font-bold text-lg uppercase tracking-widest transition-all ${
                isButtonDisabled ? "bg-gray-300 cursor-not-allowed" : "bg-black text-white hover:bg-gray-800 active:scale-[0.98]"
              }`}
            >
              {isButtonDisabled ? "Processing..." : "Add to Cart"}
            </button>
          </div>
        </div>

        {/* Similar Products */}
        <div className="mt-24">
          <h2 className="text-2xl font-bold text-center mb-10">You May Also Like</h2>
          <ProductGrid products={similarProducts} loading={loading} error={error} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;