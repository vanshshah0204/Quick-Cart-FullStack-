import React, {useState,useEffect} from "react";
import SearchBar from "../SearchBar";

function Product({searchQuery,onAddToCart}) {

  const [products, setProducts] = useState([]);

  const [sortBy, setSortBy] = useState('name'); 

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=30')
    .then(response => response.json())
    .then(data => setProducts(data.products))
    .catch(error => console.error('Error fetching data:', error));
  }, []);

  const filteredProducts = products.filter(product => 
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch(sortBy) {
      case 'name':
        return a.title.localeCompare(b.title);
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      default:
        return 0;
    }
  });

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
  };

  return(
    <div>
      <div className="sorting-controls">
        <h3>Sort Products:</h3>
        <div className="sort-buttons">
          <button 
            className={sortBy === 'name' ? 'active' : ''}
            onClick={() => handleSortChange('name')}
          >
            📝 Name (A-Z)
          </button>
          <button 
            className={sortBy === 'price-low' ? 'active' : ''}
            onClick={() => handleSortChange('price-low')}
          >
            💰 Price (Low to High)
          </button>
          <button 
            className={sortBy === 'price-high' ? 'active' : ''}
            onClick={() => handleSortChange('price-high')}
          >
            💰 Price (High to Low)
          </button>
        </div>
      </div>
      <div className="product-cards">
        {sortedProducts.length > 0 ? (
          sortedProducts.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.thumbnail} alt="Product Image"/>
              <div className="card-content">
                <h2 className="card-title">{product.title}</h2>
                <p className="card-price">${product.price}</p>
                <button className="add-to-cart-btn" onClick={() => onAddToCart(product)}>Add To Cart</button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-products">
            <p>No products found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Product