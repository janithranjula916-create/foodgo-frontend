import { API_URL, getAuthHeaders, getJsonHeaders } from "./api";

export const getAllCategories = async () => {
    const response = await fetch(`${API_URL}/api/categories`, {
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to load categories");
    }

    return await response.json();
};

export const createCategory = async (categoryData) => {
    const response = await fetch(`${API_URL}/api/categories`, {
        method: "POST",
        headers: getJsonHeaders(),
        body: JSON.stringify(categoryData),
    });

    if (!response.ok) {
        let message = "Failed to add category";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Failed to add category";
        }

        throw new Error(message);
    }

    return await response.json();
};

export const updateCategory = async (categoryId, categoryData) => {
    const response = await fetch(`${API_URL}/api/categories/${categoryId}`, {
        method: "PUT",
        headers: getJsonHeaders(),
        body: JSON.stringify(categoryData),
    });

    if (!response.ok) {
        let message = "Failed to update category";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Failed to update category";
        }

        throw new Error(message);
    }

    return await response.json();
};

export const deleteCategory = async (categoryId) => {
    const response = await fetch(`${API_URL}/api/categories/${categoryId}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        let message = "Failed to delete category";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Failed to delete category";
        }

        throw new Error(message);
    }

    return true;
};