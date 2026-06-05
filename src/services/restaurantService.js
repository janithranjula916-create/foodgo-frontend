import { API_URL, getAuthHeaders, getJsonHeaders } from "./api";

export const getAllRestaurants = async () => {
    const response = await fetch(`${API_URL}/api/restaurants`, {
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to load restaurants");
    }

    return await response.json();
};

export const getRestaurantsByOwner = async (ownerId) => {
    const response = await fetch(`${API_URL}/api/restaurants/owner/${ownerId}`, {
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to load your restaurants");
    }

    return await response.json();
};

export const createRestaurant = async (ownerId, restaurantData) => {
    const response = await fetch(`${API_URL}/api/restaurants?ownerId=${ownerId}`, {
        method: "POST",
        headers: getJsonHeaders(),
        body: JSON.stringify(restaurantData),
    });

    if (!response.ok) {
        throw new Error("Failed to add restaurant");
    }

    return await response.json();
};

export const updateRestaurant = async (restaurantId, ownerId, restaurantData) => {
    const response = await fetch(`${API_URL}/api/restaurants/${restaurantId}?ownerId=${ownerId}`, {
        method: "PUT",
        headers: getJsonHeaders(),
        body: JSON.stringify(restaurantData),
    });

    if (!response.ok) {
        throw new Error("Failed to update restaurant");
    }

    return await response.json();
};

export const deleteRestaurant = async (restaurantId) => {
    const response = await fetch(`${API_URL}/api/restaurants/${restaurantId}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to delete restaurant");
    }

    return true;
};