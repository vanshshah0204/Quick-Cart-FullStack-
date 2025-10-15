import { Link } from "react-router-dom";

function Cart({ cart, onRemove, onIncrease, onDecrease }) {
  const totalAmount = cart.map(item => item.price * item.quantity).reduce((a, b) => a + b,0);

    
  return (
    <>
        <header className="cart-header">
            <h1>Cart</h1>
            <Link to='/'>
                <button>🏠 Home</button>
            </Link>
        </header>
        <div className="cart-container">
            {cart.length === 0 ? (
                <div className="empty-cart">
                    <p>Your cart is empty.</p>
                    <p>Start shopping to add items to your cart!</p>
                </div>
            ) : (
                <>
                    <div className="cartpage-card">
                        {cart.map((item) => (
                            <div key={item.id} className="cart-item">
                                <img
                                    src={item.thumbnail}
                                    alt={item.title}
                                />
                                <div className="cart-item-details">
                                    <h3>{item.title}</h3>
                                    <p className="price">Price: ${item.price}</p>
                                    <p>Quantity: {item.quantity}</p>
                                    <p className="total">Total: ${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                                <div className="cart-item-actions">
                                    <button className="incart-modif" onClick={() => onRemove(item.id)}>Remove</button>
                                    <button className="incart-modif" onClick={() => onIncrease(item.id)}>+1</button>
                                    <button className="incart-modif" onClick={() => item.quantity === 1 ? onRemove(item.id) : onDecrease(item.id)}>-1</button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="cart-summary">
                        <h3>Cart Summary</h3>
                        <p>Total Items: {cart.reduce((sum, item) => sum + item.quantity,0)}</p>
                        <p className="total-amount">Total: ${totalAmount.toFixed(2)}</p>
                    </div>
                </>
            )}
        </div>
        <footer>
        </footer>
    </>
  );
}

export default Cart;
