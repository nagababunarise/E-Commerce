import React, { useMemo, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import "./ProductSearch.css";
import { Link } from "react-router-dom";

const ProductSearch = ({ productsList, product }) => {
  const [searchItem, setSearchItem] = useState("");
  const [sortBy, setSortBy] = useState("Name");
  const [order, setOrder] = useState("Ascending");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 15;

  const filteredProducts = useMemo(() => {
    let filtered = [...productsList].filter((product) =>
      product.title.toLowerCase().includes(searchItem.toLowerCase())
    );

    filtered.sort((a, b) => {
      if (sortBy === "Name") {
        return order === "Ascending"
          ? a.title.localeCompare(b.title)
          : b.title.localeCompare(a.title);
      } else if (sortBy === "Price") {
        const priceA = Number(a.price);
        const priceB = Number(b.price);
        return order === "Ascending" ? priceA - priceB : priceB - priceA;
      }
      return 0;
    });

    return filtered;
  }, [productsList, searchItem, sortBy, order]);

  // Pagination Logic

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="search-section">
      <h1>Product Catalog</h1>
      {/* Search Bar */}
      <div className="search-container">
        <CiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search Products..."
          onChange={(e) => {
            setSearchItem(e.target.value);
            setCurrentPage(1);
          }}
          value={searchItem}
        />
      </div>
      {/* Sort Controls */}
      <div className="sort-section-responsive-container">
        <div>
          <p className="product-count">
            {filteredProducts.length} products found .Page {currentPage} Of 2
          </p>
        </div>
        <div className="sort-by-section">
          <h2>Sort by: </h2>
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="Name">Name</option>
            <option value="Price">Price</option>
          </select>
          <select
            value={order}
            onChange={(e) => {
              setOrder(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="Ascending">Ascending</option>
            <option value="Descending">Descending</option>
          </select>
        </div>
      </div>
      <hr />
      {/* Product List or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="products-grid">
          {currentItems.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.thumbnail} alt={product.title} />
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <h4>₹{product.price}</h4>
              <div className="rating-card">
                <h5>{product.rating}</h5>
                <FaStar className="star" />
              </div>
              <span>Available:{product.stock}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-results">
          No products found matching your search criteria.
        </p>
      )}

      {totalPages > 1 && (
        <div className="page-btn-container">
          <button
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
          >
            -
          </button>
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              className={currentPage === index + 1 ? "active" : ""}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage === totalPages}
          >
            +
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductSearch;
