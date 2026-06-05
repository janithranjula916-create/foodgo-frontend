import { API_URL } from "./api";

export const loginUser = async (email, password) => {
    const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        throw new Error("Invalid email or password");
    }

    return await response.json();
};

export const registerUser = async (userData) => {
    const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
    });

    if (!response.ok) {
        let message = "Registration failed";

        try {
            const errorData = await response.json();
            message = errorData.message || message;
        } catch {
            message = "Registration failed";
        }

        throw new Error(message);
    }

    return await response.json();
};