import React, {
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useState,
} from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useFilterStore } from "../store/useFilterStore";

const MIN_PRICE = 0;
const MAX_PRICE = 100;

const FilterSideBar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const debounceRef = useRef(null);

  const {
    filters,
    setCategory,
    toggleSize,
    setColor,
    setPriceRange,
    resetFilters,
  } = useFilterStore();

  const [priceRange, setLocalPriceRange] = useState([
    MIN_PRICE,
    MAX_PRICE,
  ]);

  /* ---------------- OPTIONS ---------------- */
  const categories = useMemo(
    () => ["Plush Toys", "Teddy", "Baby Toys", "Gift Items"],
    []
  );

  const sizes = useMemo(
    () => ["70 TM", "75 TM", "80 TM", "90 TM", "100 TM"],
    []
  );

  const colors = useMemo(
    () => [
      { name: "Red", gradient: "bg-gradient-to-br from-red-400 to-red-600" },
      { name: "Blue", gradient: "bg-gradient-to-br from-blue-400 to-blue-600" },
      { name: "Yellow", gradient: "bg-gradient-to-br from-yellow-300 to-yellow-500" },
      { name: "Green", gradient: "bg-gradient-to-br from-green-400 to-green-600" },
      { name: "Black", gradient: "bg-gradient-to-br from-gray-700 to-black" },
      { name: "Milk White", gradient: "bg-gradient-to-br from-gray-100 to-gray-300" },
    ],
    []
  );

  /* ---------------- URL → STORE ---------------- */
  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);

    const min = Number(params.minPrice) || MIN_PRICE;
    const max = Number(params.maxPrice) || MAX_PRICE;

    useFilterStore.setState({
      filters: {
        category: params.category || "",
        color: params.color || "",
        size: params.size ? params.size.split(",") : [],
        minPrice: min,
        maxPrice: max,
      },
    });

    setLocalPriceRange([min, max]);
  }, [searchParams]);

  /* ---------------- STORE → URL ---------------- */
  const syncUrl = useCallback(
    (filters) => {
      const params = new URLSearchParams();

      if (filters.category) params.set("category", filters.category);
      if (filters.color) params.set("color", filters.color);
      if (filters.size.length) params.set("size", filters.size.join(","));
      if (filters.minPrice !== MIN_PRICE) params.set("minPrice", filters.minPrice);
      if (filters.maxPrice !== MAX_PRICE) params.set("maxPrice", filters.maxPrice);

      setSearchParams(params);
    },
    [setSearchParams]
  );

  useEffect(() => {
    syncUrl(filters);
  }, [filters, syncUrl]);

  /* ---------------- PRICE SLIDER ---------------- */
  const handlePriceSlider = (value, index) => {
    const updated = [...priceRange];
    updated[index] = Number(value);

    if (updated[0] > updated[1]) return;

    setLocalPriceRange(updated);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      setPriceRange(updated[0], updated[1]);
    }, 300);
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="p-4 space-y-8 text-sm">
      <h3 className="text-lg font-semibold">Filters</h3>

      {/* CATEGORY */}
      <div>
        <h4 className="font-medium mb-3">Category</h4>
        {categories.map((cat) => (
          <label key={cat} className="flex items-center gap-2 mb-2">
            <input
              type="radio"
              checked={filters.category === cat}
              onChange={() => setCategory(cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      {/* SIZE */}
      <div>
        <h4 className="font-medium mb-3">Size</h4>
        {sizes.map((size) => (
          <label key={size} className="flex items-center gap-2 mb-1">
            <input
              type="checkbox"
              checked={filters.size.includes(size)}
              onChange={() => toggleSize(size)}
            />
            {size}
          </label>
        ))}
      </div>

      {/* COLOR */}
      <div>
        <h4 className="font-medium mb-3">Color</h4>
        <div className="flex gap-4 flex-wrap">
          {colors.map((c) => {
            const active = filters.color === c.name;
            return (
              <motion.button
                key={c.name}
                aria-label={c.name}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  scale: active ? 1.25 : 1,
                  boxShadow: active
                    ? "0 0 0 4px rgba(0,0,0,0.25)"
                    : "none",
                }}
                onClick={() => setColor(c.name)}
                className={`rounded-full w-10 h-10 ${c.gradient}`}
              />
            );
          })}
        </div>
      </div>

      {/* PRICE */}
      <div>
        <h4 className="font-medium mb-3">Price Range</h4>

        <span>Minimum Price</span>
        <motion.input
          type="range"
          min={MIN_PRICE}
          max={MAX_PRICE}
          value={priceRange[0]}
          onChange={(e) => handlePriceSlider(e.target.value, 0)}
          className="w-full accent-black"
        />

        <span>Maximum Price</span>
        <motion.input
          type="range"
          min={MIN_PRICE}
          max={MAX_PRICE}
          value={priceRange[1]}
          onChange={(e) => handlePriceSlider(e.target.value, 1)}
          className="w-full accent-black"
        />

        <div className="flex justify-between text-xs text-gray-600">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      {/* CLEAR */}
      <button
        onClick={() => {
          resetFilters();
          setSearchParams({});
        }}
        className="w-full bg-gray-200 hover:bg-gray-300 py-2 rounded font-medium"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default FilterSideBar;
