import { PlusCircle, Store, Pencil, Trash2, XCircle } from "lucide-react";

function MyRestaurantPage({
                              restaurants,
                              restaurantName,
                              restaurantAddress,
                              restaurantPhone,
                              restaurantStatus,
                              editingRestaurantId,
                              setRestaurantName,
                              setRestaurantAddress,
                              setRestaurantPhone,
                              setRestaurantStatus,
                              saveRestaurant,
                              clearRestaurantForm,
                              editRestaurant,
                              openDeleteModal,
                          }) {
    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <PlusCircle size={22} />
                    <h2>{editingRestaurantId ? "Update Restaurant" : "Add My Restaurant"}</h2>
                </div>

                <form className="management-form" onSubmit={saveRestaurant}>
                    <input
                        type="text"
                        placeholder="Restaurant name"
                        value={restaurantName}
                        onChange={(e) => setRestaurantName(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Address"
                        value={restaurantAddress}
                        onChange={(e) => setRestaurantAddress(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Phone"
                        value={restaurantPhone}
                        onChange={(e) => setRestaurantPhone(e.target.value)}
                    />

                    <select
                        value={restaurantStatus}
                        onChange={(e) => setRestaurantStatus(e.target.value)}
                    >
                        <option value="OPEN">OPEN</option>
                        <option value="CLOSED">CLOSED</option>
                    </select>

                    <button type="submit">{editingRestaurantId ? "Update" : "Add"}</button>
                </form>

                {editingRestaurantId && (
                    <button className="cancel-btn" onClick={clearRestaurantForm}>
                        <XCircle size={16} />
                        Cancel Edit
                    </button>
                )}
            </div>

            <div className="table-card">
                <div className="section-title">
                    <Store size={22} />
                    <h2>My Restaurants</h2>
                </div>

                {restaurants.length === 0 ? (
                    <p className="empty-text">No restaurants found</p>
                ) : (
                    <table>
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Restaurant Name</th>
                            <th>Address</th>
                            <th>Phone</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {restaurants.map((restaurant) => (
                            <tr key={restaurant.id}>
                                <td>{restaurant.id}</td>
                                <td>{restaurant.name}</td>
                                <td>{restaurant.address}</td>
                                <td>{restaurant.phone}</td>
                                <td>
                    <span className={restaurant.status === "OPEN" ? "status-open" : "status-closed"}>
                      {restaurant.status}
                    </span>
                                </td>
                                <td>
                                    <div className="action-buttons">
                                        <button className="edit-btn" onClick={() => editRestaurant(restaurant)}>
                                            <Pencil size={15} />
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => openDeleteModal("restaurant", restaurant)}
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

export default MyRestaurantPage;