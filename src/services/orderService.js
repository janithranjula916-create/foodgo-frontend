import { API_URL, getAuthHeaders, getJsonHeaders } from "./api";

export const createOrder = async (
    customerId,
    restaurantId,
    paymentMethod,
    orderItems
) => {
    const response = await fetch(
        `${API_URL}/api/orders?customerId=${customerId}&restaurantId=${restaurantId}&paymentMethod=${paymentMethod}`,
        {
            method: "POST",
            headers: getJsonHeaders(),
            body: JSON.stringify(orderItems),
        }
    );

    if (!response.ok) {
        let message = "Failed to place order";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Failed to place order";
        }

        throw new Error(message);
    }

    return await response.json();
};

export const getAllOrders = async () => {
    const response = await fetch(`${API_URL}/api/orders`, {
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to load orders");
    }

    return await response.json();
};

export const getOrdersByRestaurant = async (restaurantId) => {
    const response = await fetch(
        `${API_URL}/api/orders/restaurant/${restaurantId}`,
        {
            headers: getAuthHeaders(),
        }
    );

    if (!response.ok) {
        throw new Error("Failed to load restaurant orders");
    }

    return await response.json();
};

export const getOrdersByCustomer = async (customerId) => {
    const response = await fetch(`${API_URL}/api/orders/customer/${customerId}`, {
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to load customer orders");
    }

    return await response.json();
};

export const getAvailableDeliveries = async () => {
    const response = await fetch(`${API_URL}/api/orders/available-deliveries`, {
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to load available deliveries");
    }

    return await response.json();
};

export const getOrdersByDriver = async (driverId) => {
    const response = await fetch(`${API_URL}/api/orders/driver/${driverId}`, {
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        throw new Error("Failed to load driver deliveries");
    }

    return await response.json();
};

export const updateOrderStatus = async (orderId, status) => {
    const response = await fetch(
        `${API_URL}/api/orders/${orderId}/status?status=${status}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
        }
    );

    if (!response.ok) {
        let message = "Failed to update order status";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Failed to update order status";
        }

        throw new Error(message);
    }

    return await response.json();
};

export const updatePaymentStatus = async (orderId, paymentStatus) => {
    const response = await fetch(
        `${API_URL}/api/orders/${orderId}/payment?paymentStatus=${paymentStatus}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
        }
    );

    if (!response.ok) {
        let message = "Failed to update payment status";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Failed to update payment status";
        }

        throw new Error(message);
    }

    return await response.json();
};

export const updatePaymentMethod = async (orderId, paymentMethod) => {
    const response = await fetch(
        `${API_URL}/api/orders/${orderId}/payment-method?paymentMethod=${paymentMethod}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
        }
    );

    if (!response.ok) {
        let message = "Failed to update payment method";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Failed to update payment method";
        }

        throw new Error(message);
    }

    return await response.json();
};

export const markCashOnDelivery = async (orderId) => {
    const response = await fetch(
        `${API_URL}/api/orders/${orderId}/cash-on-delivery`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
        }
    );

    if (!response.ok) {
        let message = "Failed to select cash on delivery";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Failed to select cash on delivery";
        }

        throw new Error(message);
    }

    return await response.json();
};

export const assignDriverToOrder = async (orderId, driverId) => {
    const response = await fetch(
        `${API_URL}/api/orders/${orderId}/assign-driver?driverId=${driverId}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
        }
    );

    if (!response.ok) {
        let message = "Failed to accept delivery";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Failed to accept delivery";
        }

        throw new Error(message);
    }

    return await response.json();
};

export const updateDeliveryStatus = async (orderId, deliveryStatus) => {
    const response = await fetch(
        `${API_URL}/api/orders/${orderId}/delivery-status?deliveryStatus=${deliveryStatus}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
        }
    );

    if (!response.ok) {
        let message = "Failed to update delivery status";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Failed to update delivery status";
        }

        throw new Error(message);
    }

    return await response.json();
};