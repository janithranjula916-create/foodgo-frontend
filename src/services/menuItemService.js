import { API_URL, getAuthHeaders, getJsonHeaders } from "./api";

export const getMenuItemsByRestaurant = async (restaurantId) => {
    const response = await fetch(`${API_URL}/api/menu-items/restaurant/${restaurantId}`, {
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to load menu items");
    }

    return await response.json();
};

export const createMenuItem = async (restaurantId, categoryId, menuItemData) => {
    const response = await fetch(
        `${API_URL}/api/menu-items?restaurantId=${restaurantId}&categoryId=${categoryId}`,
        {
            method: "POST",
            headers: getJsonHeaders(),
            body: JSON.stringify(menuItemData),
        }
    );

    if (!response.ok) {
        throw new Error("Failed to add menu item");
    }

    return await response.json();
};

export const updateMenuItem = async (menuItemId, restaurantId, categoryId, menuItemData) => {
    const response = await fetch(
        `${API_URL}/api/menu-items/${menuItemId}?restaurantId=${restaurantId}&categoryId=${categoryId}`,
        {
            method: "PUT",
            headers: getJsonHeaders(),
            body: JSON.stringify(menuItemData),
        }
    );

    if (!response.ok) {
        throw new Error("Failed to update menu item");
    }

    return await response.json();
};

export const deleteMenuItem = async (menuItemId) => {
    const response = await fetch(`${API_URL}/api/menu-items/${menuItemId}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to delete menu item");
    }

    return true;
};