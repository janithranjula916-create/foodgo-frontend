import { Store, Pencil, Trash2 } from "lucide-react";

function ManageRestaurantsPage({
                                   adminRestaurants,
                                   updateRestaurantStatusByAdmin,
                                   openDeleteModal,
                               }) {
    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <Store size={22} />
                    <h2>Manage Restaurants</h2>
                </div>

                {adminRestaurants.length === 0 ? (
                    <p className="empty-text">No restaurants found</p>
                ) : (
                    <table>
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Restaurant</th>
                            <th>Address</th>
                            <th>Phone</th>
                            <th>Status</th>
                            <th>Owner</th>
                            <th>Owner Email</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {adminRestaurants.map((restaurant) => (
                            <tr key={restaurant.id}>
                                <td>{restaurant.id}</td>
                                <td>{restaurant.name}</td>
                                <td>{restaurant.address}</td>
                                <td>{restaurant.phone}</td>
                                <td>
                    <span
                        className={
                            restaurant.status === "OPEN"
                                ? "status-open"
                                : "status-closed"
                        }
                    >
                      {restaurant.status}
                    </span>
                                </td>
                                <td>{restaurant.owner?.name || "N/A"}</td>
                                <td>{restaurant.owner?.email || "N/A"}</td>
                                <td>
                                    <div className="action-buttons">
                                        {restaurant.status === "OPEN" ? (
                                            <button
                                                className="edit-btn"
                                                onClick={() =>
                                                    updateRestaurantStatusByAdmin(
                                                        restaurant,
                                                        "CLOSED"
                                                    )
                                                }
                                            >
                                                <Pencil size={15} />
                                                Close
                                            </button>
                                        ) : (
                                            <button
                                                className="edit-btn"
                                                onClick={() =>
                                                    updateRestaurantStatusByAdmin(restaurant, "OPEN")
                                                }
                                            >
                                                <Pencil size={15} />
                                                Open
                                            </button>
                                        )}

                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                openDeleteModal("admin-restaurant", restaurant)
                                            }
                                        >
                                            <Trash2 size={15} />
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default ManageRestaurantsPage;