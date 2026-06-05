import { Trash2 } from "lucide-react";

function ConfirmModal({
                          deleteType,
                          deleteTarget,
                          closeDeleteModal,
                          confirmDelete,
                      }) {
    if (!deleteTarget) return null;

    const getDeleteTitle = () => {
        if (deleteType === "restaurant") return "Restaurant";
        if (deleteType === "admin-restaurant") return "Restaurant";
        if (deleteType === "menu-item") return "Menu Item";
        if (deleteType === "category") return "Category";
        if (deleteType === "admin-user") return "User";
        return "Item";
    };

    return (
        <div className="modal-overlay">
            <div className="confirm-modal">
                <div className="modal-icon danger-icon">
                    <Trash2 size={30} />
                </div>

                <h2>Delete {getDeleteTitle()}?</h2>

                <p>
                    Are you sure you want to delete{" "}
                    <strong>{deleteTarget.name}</strong>?
                </p>

                <div className="modal-actions">
                    <button className="modal-cancel-btn" onClick={closeDeleteModal}>
                        Cancel
                    </button>

                    <button className="modal-delete-btn" onClick={confirmDelete}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmModal;