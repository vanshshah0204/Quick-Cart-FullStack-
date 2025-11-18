import React, { useState, useEffect } from "react";

const fallbackProducts = [
  {
    id: 1,
    title: "Gaming Keyboard",
    price: 99,
    thumbnail: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 129,
    thumbnail: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 3,
    title: "Wireless Headphones",
    price: 79,
    thumbnail: "https://images.unsplash.com/photo-1518444028784-3d5400e7c8cb?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 4,
    title: "Bluetooth Speaker",
    price: 59,
    thumbnail: "https://images.unsplash.com/photo-1470229538611-16ba8c7ffbd7?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 5,
    title: "DSLR Camera",
    price: 899,
    thumbnail: "https://images.unsplash.com/photo-1519183071298-a2962be90b8e?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 6,
    title: "Noise Cancelling Earbuds",
    price: 149,
    thumbnail: "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 7,
    title: "Mechanical Mouse",
    price: 45,
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 8,
    title: "4K Monitor",
    price: 399,
    thumbnail: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 9,
    title: "Portable SSD 1TB",
    price: 189,
    thumbnail: "https://images.unsplash.com/photo-1517436073-3b3c6d632eb2?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 10,
    title: "Fitness Tracker",
    price: 69,
    thumbnail: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 11,
    title: "Laptop Stand",
    price: 35,
    thumbnail: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=600&q=60",
  },
  {
    id: 12,
    title: "USB-C Hub",
    price: 49,
    thumbnail: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=60",
  },
];

function Product({searchQuery,onAddToCart}) {

  const [products, setProducts] = useState(fallbackProducts);
  const [sortBy, setSortBy] = useState('name'); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30');
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        if (isMounted) {
          setProducts(data.products || fallbackProducts);
        }
      } catch (err) {
        if (isMounted) {
          console.error('Error fetching products:', err);
          setError('Unable to load products from the server. Showing fallback items.');
          setProducts(fallbackProducts);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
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
      {error && <p className="status-message">{error}</p>}
      <div className="product-cards">
        {loading ? (
          <div className="no-products">
            <p>Loading products...</p>
          </div>
        ) : sortedProducts.length > 0 ? (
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