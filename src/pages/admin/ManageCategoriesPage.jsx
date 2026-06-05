import { Tags, PlusCircle, Pencil, Trash2, XCircle } from "lucide-react";

function ManageCategoriesPage({
                                  adminCategories,
                                  categoryName,
                                  categoryDescription,
                                  editingCategoryId,
                                  setCategoryName,
                                  setCategoryDescription,
                                  saveCategory,
                                  clearCategoryForm,
                                  editCategory,
                                  openDeleteModal,
                              }) {
    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <PlusCircle size={22} />
                    <h2>{editingCategoryId ? "Update Category" : "Add Category"}</h2>
                </div>

                <form className="management-form" onSubmit={saveCategory}>
                    <input
                        type="text"
                        placeholder="Category name"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Category description"
                        value={categoryDescription}
                        onChange={(e) => setCategoryDescription(e.target.value)}
                    />

                    <button type="submit">
                        {editingCategoryId ? "Update" : "Add"}
                    </button>
                </form>

                {editingCategoryId && (
                    <button className="cancel-btn" onClick={clearCategoryForm}>
                        <XCircle size={16} />
                        Cancel Edit
                    </button>
                )}
            </div>

            <div className="table-card">
                <div className="section-title">
                    <Tags size={22} />
                    <h2>Manage Categories</h2>
                </div>

                {adminCategories.length === 0 ? (
                    <p className="empty-text">No categories found</p>
                ) : (
                    <table>
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Category Name</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {adminCategories.map((category) => (
                            <tr key={category.id}>
                                <td>{category.id}</td>
                                <td>{category.name}</td>
                                <td>{category.description}</td>
                                <td>
                                    <div className="action-buttons">
                                        <button
                                            className="edit-btn"
                                            onClick={() => editCategory(category)}
                                        >
                                            <Pencil size={15} />
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => openDeleteModal("category", category)}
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

export default ManageCategoriesPage;