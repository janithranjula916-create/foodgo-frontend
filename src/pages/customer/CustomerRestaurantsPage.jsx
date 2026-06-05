import { Store } from "lucide-react";

function CustomerRestaurantsPage({ customerRestaurants, viewCustomerMenu }) {
    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <Store size={22} />
                    <h2>Select Restaurant</h2>
                </div>

                {customerRestaurants.length === 0 ? (
                    <p className="empty-text">No open restaurants found</p>
                ) : (
                    <div className="restaurant-grid">
                        {customerRestaurants.map((restaurant) => (
                            <div className="restaurant-card" key={restaurant.id}>
                                <div className="restaurant-icon">
                                    <Store size={32} />
                                </div>

                                <div>
                                    <h3>{restaurant.name}</h3>
                                    <p>{restaurant.address}</p>
                                    <small>{restaurant.phone}</small>
                                </div>

                                <button onClick={() => viewCustomerMenu(restaurant)}>
                                    View Menu
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default CustomerRestaurantsPage;