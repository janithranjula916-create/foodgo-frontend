import { Utensils, ShoppingCart } from "lucide-react";
import FoodGrid from "../../components/FoodGrid";

function CustomerMenuPage({
                              customerSelectedRestaurant,
                              customerMenuItems,
                              cartItems,
                              loadCustomerRestaurants,
                              setActivePage,
                              addToCart,
                          }) {
    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <Utensils size={22} />
                    <h2>{customerSelectedRestaurant?.name} Menu</h2>
                </div>

                <div className="page-actions">
                    <button className="back-btn" onClick={loadCustomerRestaurants}>
                        Back to Restaurants
                    </button>

                    <button className="cart-btn" onClick={() => setActivePage("cart")}>
                        <ShoppingCart size={16} />
                        View Cart ({cartItems.length})
                    </button>
                </div>

                {customerMenuItems.length === 0 ? (
                    <p className="empty-text">No available menu items found</p>
                ) : (
                    <FoodGrid
                        items={customerMenuItems}
                        ownerMode={false}
                        onAddToCart={addToCart}
                    />
                )}
            </div>
        </div>
    );
}

export default CustomerMenuPage;