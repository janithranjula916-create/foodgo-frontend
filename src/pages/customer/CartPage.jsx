import {
    ShoppingCart,
    Store,
    ImageIcon,
    Minus,
    Plus,
    Trash2,
    Package,
    Wallet,
    Truck,
} from "lucide-react";

const DELIVERY_FEE = 300;

function CartPage({
                      customerSelectedRestaurant,
                      cartItems,
                      increaseQuantity,
                      decreaseQuantity,
                      removeFromCart,
                      getCartTotal,
                      placeOrder,
                      selectedPaymentMethod,
                      setSelectedPaymentMethod,
                  }) {
    const foodAmount = getCartTotal();
    const totalAmount = foodAmount + DELIVERY_FEE;

    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <ShoppingCart size={22} />
                    <h2>My Cart</h2>
                </div>

                {!customerSelectedRestaurant && (
                    <p className="empty-text">
                        Please select a restaurant and add food items first.
                    </p>
                )}

                {customerSelectedRestaurant && (
                    <div className="cart-restaurant-info">
                        <Store size={20} />
                        <div>
                            <strong>{customerSelectedRestaurant.name}</strong>
                            <span>{customerSelectedRestaurant.address}</span>
                        </div>
                    </div>
                )}

                {cartItems.length === 0 ? (
                    <p className="empty-text">Cart is empty</p>
                ) : (
                    <>
                        <div className="cart-list">
                            {cartItems.map((cartItem) => (
                                <div className="cart-item" key={cartItem.menuItem.id}>
                                    <div className="cart-item-image-box">
                                        {cartItem.menuItem.imageUrl ? (
                                            <img
                                                src={cartItem.menuItem.imageUrl}
                                                alt={cartItem.menuItem.name}
                                            />
                                        ) : (
                                            <ImageIcon size={28} />
                                        )}
                                    </div>

                                    <div className="cart-item-info">
                                        <h3>{cartItem.menuItem.name}</h3>
                                        <p>Rs. {cartItem.menuItem.price}</p>
                                    </div>

                                    <div className="quantity-controls">
                                        <button onClick={() => decreaseQuantity(cartItem.menuItem.id)}>
                                            <Minus size={15} />
                                        </button>

                                        <span>{cartItem.quantity}</span>

                                        <button onClick={() => increaseQuantity(cartItem.menuItem.id)}>
                                            <Plus size={15} />
                                        </button>
                                    </div>

                                    <strong className="cart-subtotal">
                                        Rs. {cartItem.menuItem.price * cartItem.quantity}
                                    </strong>

                                    <button
                                        className="delete-btn"
                                        onClick={() => removeFromCart(cartItem.menuItem.id)}
                                    >
                                        <Trash2 size={15} />
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="table-card payment-method-card">
                            <div className="section-title">
                                <Wallet size={22} />
                                <h2>Select Payment Method</h2>
                            </div>

                            <div className="payment-method-grid">
                                <button
                                    type="button"
                                    className={
                                        selectedPaymentMethod === "ONLINE"
                                            ? "payment-method-option active-payment-method"
                                            : "payment-method-option"
                                    }
                                    onClick={() => setSelectedPaymentMethod("ONLINE")}
                                >
                                    <Wallet size={24} />
                                    <div>
                                        <strong>Online Payment</strong>
                                        <span>Simulated online payment for assignment</span>
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    className={
                                        selectedPaymentMethod === "COD"
                                            ? "payment-method-option active-payment-method"
                                            : "payment-method-option"
                                    }
                                    onClick={() => setSelectedPaymentMethod("COD")}
                                >
                                    <Truck size={24} />
                                    <div>
                                        <strong>Cash On Delivery</strong>
                                        <span>Pay cash to driver after delivery</span>
                                    </div>
                                </button>
                            </div>
                        </div>

                        <div className="cart-summary">
                            <div>
                                <span>Food Amount</span>
                                <strong>Rs. {foodAmount}</strong>
                            </div>

                            <div>
                                <span>Delivery Fee</span>
                                <strong>Rs. {DELIVERY_FEE}</strong>
                            </div>

                            <div>
                                <span>Total Payable</span>
                                <strong>Rs. {totalAmount}</strong>
                            </div>

                            <div>
                                <span>Payment Method</span>
                                <strong>
                                    {selectedPaymentMethod === "COD"
                                        ? "Cash On Delivery"
                                        : "Online Payment"}
                                </strong>
                            </div>

                            <button onClick={placeOrder}>
                                <Package size={17} />
                                Place Order
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default CartPage;