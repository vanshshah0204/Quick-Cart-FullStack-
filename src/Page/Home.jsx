import Product from "../products/Product";
import SearchBar from "../SearchBar";
import { Link } from "react-router-dom";

function Home({
  searchQuery,
  setSearchQuery,
  onAddToCart,
  showCartLink = true,
  cartCount = 0,
  onCartClick,
}) {
  return (
    <>
      <header className="cart-header">
        <h1>Quick Cart</h1>
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        {showCartLink ? (
          <Link to="/cart">
            <button>🛒 Cart ({cartCount})</button>
          </Link>
        ) : (
          <button onClick={onCartClick} disabled={!onCartClick}>
            🛒 Cart ({cartCount})
          </button>
        )}
      </header>
      <main>
        <div>
          <Product searchQuery={searchQuery} onAddToCart={onAddToCart} />
        </div>
      </main>
      <footer></footer>
    </>
  );
}

export default Home;