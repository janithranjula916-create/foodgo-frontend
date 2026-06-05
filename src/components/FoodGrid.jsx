import {
    ImageIcon,
    Pencil,
    Trash2,
    ShoppingCart,
} from "lucide-react";

function FoodGrid({ items, ownerMode, onEdit, onDelete, onAddToCart }) {
    return (
        <div className="food-grid">
            {items.map((item) => (
                <div className="food-card" key={item.id}>
                    <div className="food-image-box">
                        {item.imageUrl ? (
                            <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="food-image"
                            />
                        ) : (
                            <div className="food-image-placeholder">
                                <ImageIcon size={36} />
                                <span>No Image</span>
                            </div>
                        )}

                        <span
                            className={
                                item.available
                                    ? "food-badge available"
                                    : "food-badge unavailable"
                            }
                        >
              {item.available ? "AVAILABLE" : "NOT AVAILABLE"}
            </span>
                    </div>

                    <div className="food-content">
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>

                        <div className="food-meta">
                            <span>{item.category?.name}</span>
                            <span>{item.restaurant?.name}</span>
                        </div>

                        <div className="food-footer">
                            <strong>Rs. {item.price}</strong>

                            {ownerMode ? (
                                <div className="action-buttons">
                                    <button className="edit-btn" onClick={() => onEdit(item)}>
                                        <Pencil size={15} />
                                        Edit
                                    </button>

                                    <button className="delete-btn" onClick={() => onDelete(item)}>
                                        <Trash2 size={15} />
                                        Delete
                                    </button>
                                </div>
                            ) : (
                                <button className="cart-btn" onClick={() => onAddToCart(item)}>
                                    <ShoppingCart size={16} />
                                    Add
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default FoodGrid;