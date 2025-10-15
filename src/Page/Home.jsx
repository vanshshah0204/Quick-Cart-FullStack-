import Product from "../products/Product"
import SearchBar from "../SearchBar"
import { Link } from "react-router-dom"
function Home({ searchQuery, setSearchQuery, onAddToCart }) {
    return (
        <>
            <header className="cart-header">
                <h1>Quick Cart</h1>
                <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                <Link to="/cart"><button>🛒Cart</button></Link>
            </header>
            <main>
                <div>
                    <Product searchQuery={searchQuery} onAddToCart={onAddToCart} />
                </div>
            </main>
            <footer>
            </footer>
        </>
    )
}

export default Home