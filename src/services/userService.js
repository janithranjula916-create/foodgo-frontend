import { API_URL, getAuthHeaders } from "./api";

export const getAllUsers = async () => {
    const response = await fetch(`${API_URL}/api/users`, {
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to load users");
    }

    return await response.json();
};

export const deleteUser = async (userId) => {
    const response = await fetch(`${API_URL}/api/users/${userId}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        let message = "Failed to delete user";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Failed to delete user";
        }

        throw new Error(message);
    }

    return true;
};