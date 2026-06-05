import { PlusCircle, Utensils, XCircle } from "lucide-react";
import FoodGrid from "../../components/FoodGrid";

function MyMenuItemsPage({
                             restaurants,
                             categories,
                             menuItems,
                             selectedRestaurantId,
                             menuCategoryId,
                             menuItemName,
                             menuItemDescription,
                             menuItemPrice,
                             menuItemImageUrl,
                             menuItemAvailable,
                             editingMenuItemId,
                             handleRestaurantSelect,
                             setMenuCategoryId,
                             setMenuItemName,
                             setMenuItemDescription,
                             setMenuItemPrice,
                             setMenuItemImageUrl,
                             setMenuItemAvailable,
                             saveMenuItem,
                             clearMenuItemForm,
                             editMenuItem,
                             openDeleteModal,
                         }) {
    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <PlusCircle size={22} />
                    <h2>{editingMenuItemId ? "Update Menu Item" : "Add Menu Item"}</h2>
                </div>

                {restaurants.length === 0 ? (
                    <p className="empty-text">Please add a restaurant first before adding menu items.</p>
                ) : categories.length === 0 ? (
                    <p className="empty-text">No categories found. Admin must create categories first.</p>
                ) : (
                    <form className="management-form menu-form" onSubmit={saveMenuItem}>
                        <select
                            value={selectedRestaurantId}
                            onChange={(e) => handleRestaurantSelect(e.target.value)}
                        >
                            {restaurants.map((restaurant) => (
                                <option key={restaurant.id} value={restaurant.id}>
                                    {restaurant.name}
                                </option>
                            ))}
                        </select>

                        <select
                            value={menuCategoryId}
                            onChange={(e) => setMenuCategoryId(e.target.value)}
                        >
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>

                        <input
                            type="text"
                            placeholder="Food name"
                            value={menuItemName}
                            onChange={(e) => setMenuItemName(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Description"
                            value={menuItemDescription}
                            onChange={(e) => setMenuItemDescription(e.target.value)}
                        />

                        <input
                            type="number"
                            placeholder="Price"
                            value={menuItemPrice}
                            onChange={(e) => setMenuItemPrice(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Image URL"
                            value={menuItemImageUrl}
                            onChange={(e) => setMenuItemImageUrl(e.target.value)}
                        />

                        <select
                            value={menuItemAvailable ? "true" : "false"}
                            onChange={(e) => setMenuItemAvailable(e.target.value === "true")}
                        >
                            <option value="true">Available</option>
                            <option value="false">Not Available</option>
                        </select>

                        <button type="submit">{editingMenuItemId ? "Update" : "Add"}</button>
                    </form>
                )}

                {editingMenuItemId && (
                    <button className="cancel-btn" onClick={clearMenuItemForm}>
                        <XCircle size={16} />
                        Cancel Edit
                    </button>
                )}
            </div>

            <div className="table-card">
                <div className="section-title">
                    <Utensils size={22} />
                    <h2>My Menu Items</h2>
                </div>

                {menuItems.length === 0 ? (
                    <p className="empty-text">No menu items found for selected restaurant</p>
                ) : (
                    <FoodGrid
                        items={menuItems}
                        ownerMode={true}
                        onEdit={editMenuItem}
                        onDelete={(item) => openDeleteModal("menu-item", item)}
                    />
                )}
            </div>
        </div>
    );
}

export default MyMenuItemsPage;