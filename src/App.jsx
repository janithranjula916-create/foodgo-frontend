import { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import ConfirmModal from "./components/ConfirmModal";

import LoginPage from "./pages/auth/LoginPage";

import RestaurantOwnerDashboard from "./pages/restaurantOwner/RestaurantOwnerDashboard";
import MyRestaurantPage from "./pages/restaurantOwner/MyRestaurantPage";
import MyMenuItemsPage from "./pages/restaurantOwner/MyMenuItemsPage";
import OwnerOrdersPage from "./pages/restaurantOwner/OwnerOrdersPage";
import MyIncomePage from "./pages/restaurantOwner/MyIncomePage";

import CustomerDashboard from "./pages/customer/CustomerDashboard";
import CustomerRestaurantsPage from "./pages/customer/CustomerRestaurantsPage";
import CustomerMenuPage from "./pages/customer/CustomerMenuPage";
import CartPage from "./pages/customer/CartPage";
import CustomerOrdersPage from "./pages/customer/CustomerOrdersPage";
import PaymentsPage from "./pages/customer/PaymentsPage";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsersPage from "./pages/admin/ManageUsersPage";
import ManageCategoriesPage from "./pages/admin/ManageCategoriesPage";
import ManageRestaurantsPage from "./pages/admin/ManageRestaurantsPage";
import PlatformReportsPage from "./pages/admin/PlatformReportsPage";

import DriverDashboard from "./pages/driver/DriverDashboard";
import AvailableDeliveriesPage from "./pages/driver/AvailableDeliveriesPage";
import MyDeliveriesPage from "./pages/driver/MyDeliveriesPage";
import DriverIncomePage from "./pages/driver/DriverIncomePage";

import { loginUser, registerUser } from "./services/authService";
import { getAllUsers, deleteUser } from "./services/userService";
import {
  getAllRestaurants,
  getRestaurantsByOwner,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from "./services/restaurantService";
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "./services/categoryService";
import {
  getMenuItemsByRestaurant,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "./services/menuItemService";
import {
  createOrder,
  getAllOrders,
  getOrdersByRestaurant,
  getOrdersByCustomer,
  getAvailableDeliveries,
  getOrdersByDriver,
  assignDriverToOrder,
  updateDeliveryStatus as updateDeliveryStatusApi,
  updateOrderStatus as updateOrderStatusApi,
  updatePaymentStatus as updatePaymentStatusApi,
} from "./services/orderService";

function App() {
  const [isRegister, setIsRegister] = useState(false);

  const [email, setEmail] = useState("admin@gmail.com");
  const [password, setPassword] = useState("12345");

  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerRole, setRegisterRole] = useState("CUSTOMER");

  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [userId, setUserId] = useState(localStorage.getItem("id") || "");
  const [userName, setUserName] = useState(localStorage.getItem("name") || "");
  const [userEmail, setUserEmail] = useState(localStorage.getItem("email") || "");
  const [userRole, setUserRole] = useState(localStorage.getItem("role") || "");

  const [message, setMessage] = useState("");
  const [activePage, setActivePage] = useState("dashboard");

  const [restaurants, setRestaurants] = useState([]);
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);

  const [adminUsers, setAdminUsers] = useState([]);
  const [userRoleFilter, setUserRoleFilter] = useState("ALL");

  const [adminCategories, setAdminCategories] = useState([]);
  const [adminRestaurants, setAdminRestaurants] = useState([]);

  const [reportUsers, setReportUsers] = useState([]);
  const [reportRestaurants, setReportRestaurants] = useState([]);
  const [reportCategories, setReportCategories] = useState([]);
  const [reportOrders, setReportOrders] = useState([]);

  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const [categoryDescription, setCategoryDescription] = useState("");

  const [editingRestaurantId, setEditingRestaurantId] = useState(null);
  const [restaurantName, setRestaurantName] = useState("");
  const [restaurantAddress, setRestaurantAddress] = useState("");
  const [restaurantPhone, setRestaurantPhone] = useState("");
  const [restaurantStatus, setRestaurantStatus] = useState("OPEN");

  const [selectedRestaurantId, setSelectedRestaurantId] = useState("");
  const [selectedRestaurantName, setSelectedRestaurantName] = useState("");

  const [editingMenuItemId, setEditingMenuItemId] = useState(null);
  const [menuItemName, setMenuItemName] = useState("");
  const [menuItemDescription, setMenuItemDescription] = useState("");
  const [menuItemPrice, setMenuItemPrice] = useState("");
  const [menuItemAvailable, setMenuItemAvailable] = useState(true);
  const [menuCategoryId, setMenuCategoryId] = useState("");
  const [menuItemImageUrl, setMenuItemImageUrl] = useState("");

  const [customerRestaurants, setCustomerRestaurants] = useState([]);
  const [customerMenuItems, setCustomerMenuItems] = useState([]);
  const [customerSelectedRestaurant, setCustomerSelectedRestaurant] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [customerOrders, setCustomerOrders] = useState([]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("ONLINE");

  const [ownerOrders, setOwnerOrders] = useState([]);
  const [selectedOrderRestaurantId, setSelectedOrderRestaurantId] = useState("");

  const [availableDeliveries, setAvailableDeliveries] = useState([]);
  const [driverDeliveries, setDriverDeliveries] = useState([]);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteType, setDeleteType] = useState("");

  const saveUserSession = (result) => {
    localStorage.setItem("token", result.token);
    localStorage.setItem("id", result.id);
    localStorage.setItem("name", result.name);
    localStorage.setItem("email", result.email);
    localStorage.setItem("role", result.role);

    setToken(result.token);
    setUserId(result.id);
    setUserName(result.name);
    setUserEmail(result.email);
    setUserRole(result.role);
    setActivePage("dashboard");
  };

  const login = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const result = await loginUser(email, password);
      saveUserSession(result);
      setMessage("Login successful");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const register = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!registerName || !registerEmail || !registerPassword) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      const result = await registerUser({
        name: registerName,
        email: registerEmail,
        password: registerPassword,
        role: registerRole,
      });

      saveUserSession(result);
      setMessage("Registration successful");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const clearRestaurantForm = () => {
    setEditingRestaurantId(null);
    setRestaurantName("");
    setRestaurantAddress("");
    setRestaurantPhone("");
    setRestaurantStatus("OPEN");
  };

  const clearMenuItemForm = () => {
    setEditingMenuItemId(null);
    setMenuItemName("");
    setMenuItemDescription("");
    setMenuItemPrice("");
    setMenuItemAvailable(true);
    setMenuItemImageUrl("");
    setMenuCategoryId(categories.length > 0 ? categories[0].id : "");
  };

  const clearCategoryForm = () => {
    setEditingCategoryId(null);
    setCategoryName("");
    setCategoryDescription("");
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("id");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("role");

    setToken("");
    setUserId("");
    setUserName("");
    setUserEmail("");
    setUserRole("");
    setMessage("");
    setActivePage("dashboard");

    setRestaurants([]);
    setCategories([]);
    setMenuItems([]);
    setAdminUsers([]);
    setUserRoleFilter("ALL");
    setAdminCategories([]);
    setAdminRestaurants([]);
    setReportUsers([]);
    setReportRestaurants([]);
    setReportCategories([]);
    setReportOrders([]);
    setCustomerRestaurants([]);
    setCustomerMenuItems([]);
    setCustomerSelectedRestaurant(null);
    setCartItems([]);
    setCustomerOrders([]);
    setSelectedPaymentMethod("ONLINE");
    setOwnerOrders([]);
    setSelectedOrderRestaurantId("");
    setAvailableDeliveries([]);
    setDriverDeliveries([]);

    clearRestaurantForm();
    clearMenuItemForm();
    clearCategoryForm();
  };

  const loadManageUsersPage = async () => {
    setActivePage("manage-users");
    setMessage("");

    try {
      const result = await getAllUsers();
      setAdminUsers(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadManageCategoriesPage = async () => {
    setActivePage("manage-categories");
    setMessage("");

    try {
      const result = await getAllCategories();
      setAdminCategories(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const saveCategory = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!categoryName || !categoryDescription) {
      setMessage("Please fill category name and description");
      return;
    }

    const categoryData = {
      name: categoryName,
      description: categoryDescription,
    };

    try {
      if (editingCategoryId) {
        await updateCategory(editingCategoryId, categoryData);
        setMessage("Category updated successfully");
      } else {
        await createCategory(categoryData);
        setMessage("Category added successfully");
      }

      clearCategoryForm();
      await loadManageCategoriesPage();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const editCategory = (category) => {
    setEditingCategoryId(category.id);
    setCategoryName(category.name);
    setCategoryDescription(category.description);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const loadManageRestaurantsPage = async () => {
    setActivePage("manage-restaurants");
    setMessage("");

    try {
      const result = await getAllRestaurants();
      setAdminRestaurants(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadPlatformReportsPage = async () => {
    setActivePage("platform-reports");
    setMessage("");

    try {
      const usersResult = await getAllUsers();
      const restaurantsResult = await getAllRestaurants();
      const categoriesResult = await getAllCategories();
      const ordersResult = await getAllOrders();

      setReportUsers(usersResult);
      setReportRestaurants(restaurantsResult);
      setReportCategories(categoriesResult);
      setReportOrders(ordersResult);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const updateRestaurantStatusByAdmin = async (restaurant, status) => {
    setMessage("");

    const ownerId = restaurant.owner?.id;

    if (!ownerId) {
      setMessage("Restaurant owner ID not found");
      return;
    }

    const restaurantData = {
      name: restaurant.name,
      address: restaurant.address,
      phone: restaurant.phone,
      status,
    };

    try {
      await updateRestaurant(restaurant.id, ownerId, restaurantData);
      setMessage(`Restaurant status changed to ${status}`);
      await loadManageRestaurantsPage();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadMyRestaurants = async () => {
    setActivePage("my-restaurant");
    setMessage("");

    try {
      const result = await getRestaurantsByOwner(userId);
      setRestaurants(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadMenuItemsByRestaurant = async (restaurantId) => {
    if (!restaurantId) return;

    try {
      const result = await getMenuItemsByRestaurant(restaurantId);
      setMenuItems(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadMyMenuItemsPage = async () => {
    setActivePage("my-menu-items");
    setMessage("");

    try {
      const restaurantResult = await getRestaurantsByOwner(userId);
      setRestaurants(restaurantResult);

      const categoryResult = await getAllCategories();
      setCategories(categoryResult);

      if (categoryResult.length > 0) {
        setMenuCategoryId(categoryResult[0].id);
      }

      if (restaurantResult.length > 0) {
        const firstRestaurantId = restaurantResult[0].id;
        setSelectedRestaurantId(firstRestaurantId);
        setSelectedRestaurantName(restaurantResult[0].name);
        await loadMenuItemsByRestaurant(firstRestaurantId);
      } else {
        setSelectedRestaurantId("");
        setSelectedRestaurantName("");
        setMenuItems([]);
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleRestaurantSelect = async (restaurantId) => {
    setSelectedRestaurantId(restaurantId);

    const restaurant = restaurants.find(
        (item) => String(item.id) === String(restaurantId)
    );

    setSelectedRestaurantName(restaurant ? restaurant.name : "");
    clearMenuItemForm();
    await loadMenuItemsByRestaurant(restaurantId);
  };

  const loadCustomerRestaurants = async () => {
    setActivePage("customer-restaurants");
    setMessage("");
    setCustomerSelectedRestaurant(null);
    setCustomerMenuItems([]);

    try {
      const result = await getAllRestaurants();
      const openRestaurants = result.filter(
          (restaurant) => restaurant.status === "OPEN"
      );

      setCustomerRestaurants(openRestaurants);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const viewCustomerMenu = async (restaurant) => {
    setActivePage("customer-menu");
    setMessage("");
    setCustomerSelectedRestaurant(restaurant);

    try {
      const result = await getMenuItemsByRestaurant(restaurant.id);
      const availableItems = result.filter((item) => item.available);

      setCustomerMenuItems(availableItems);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadCustomerOrdersPage = async () => {
    setActivePage("customer-orders");
    setMessage("");

    try {
      const result = await getOrdersByCustomer(userId);
      setCustomerOrders(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadCustomerPaymentsPage = async () => {
    setActivePage("payments");
    setMessage("");

    try {
      const result = await getOrdersByCustomer(userId);
      setCustomerOrders(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const payOrder = async (orderId) => {
    setMessage("");

    try {
      await updatePaymentStatusApi(orderId, "PAID");
      setMessage("Payment completed successfully");
      await loadCustomerPaymentsPage();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const saveRestaurant = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!restaurantName || !restaurantAddress || !restaurantPhone) {
      setMessage("Please fill all restaurant fields");
      return;
    }

    const restaurantData = {
      name: restaurantName,
      address: restaurantAddress,
      phone: restaurantPhone,
      status: restaurantStatus,
    };

    try {
      if (editingRestaurantId) {
        await updateRestaurant(editingRestaurantId, userId, restaurantData);
        setMessage("Restaurant updated successfully");
      } else {
        await createRestaurant(userId, restaurantData);
        setMessage("Restaurant added successfully");
      }

      clearRestaurantForm();
      await loadMyRestaurants();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const editRestaurant = (restaurant) => {
    setEditingRestaurantId(restaurant.id);
    setRestaurantName(restaurant.name);
    setRestaurantAddress(restaurant.address);
    setRestaurantPhone(restaurant.phone);
    setRestaurantStatus(restaurant.status);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveMenuItem = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!selectedRestaurantId) {
      setMessage("Please select a restaurant");
      return;
    }

    if (!menuCategoryId) {
      setMessage("Please select a category");
      return;
    }

    if (!menuItemName || !menuItemDescription || !menuItemPrice) {
      setMessage("Please fill food name, description, and price");
      return;
    }

    const menuItemData = {
      name: menuItemName,
      description: menuItemDescription,
      price: Number(menuItemPrice),
      available: menuItemAvailable,
      imageUrl: menuItemImageUrl,
    };

    try {
      if (editingMenuItemId) {
        await updateMenuItem(
            editingMenuItemId,
            selectedRestaurantId,
            menuCategoryId,
            menuItemData
        );
        setMessage("Menu item updated successfully");
      } else {
        await createMenuItem(selectedRestaurantId, menuCategoryId, menuItemData);
        setMessage("Menu item added successfully");
      }

      clearMenuItemForm();
      await loadMenuItemsByRestaurant(selectedRestaurantId);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const editMenuItem = (item) => {
    setEditingMenuItemId(item.id);
    setMenuItemName(item.name);
    setMenuItemDescription(item.description);
    setMenuItemPrice(item.price);
    setMenuItemAvailable(item.available);
    setMenuItemImageUrl(item.imageUrl || "");
    setMenuCategoryId(item.category?.id || "");
    setSelectedRestaurantId(item.restaurant?.id || selectedRestaurantId);
    setSelectedRestaurantName(item.restaurant?.name || selectedRestaurantName);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (item) => {
    setMessage("");

    if (!customerSelectedRestaurant) {
      setMessage("Please select a restaurant first");
      return;
    }

    const existingItem = cartItems.find(
        (cartItem) => cartItem.menuItem.id === item.id
    );

    if (existingItem) {
      setCartItems(
          cartItems.map((cartItem) =>
              cartItem.menuItem.id === item.id
                  ? { ...cartItem, quantity: cartItem.quantity + 1 }
                  : cartItem
          )
      );
    } else {
      setCartItems([...cartItems, { menuItem: item, quantity: 1 }]);
    }

    setMessage(`${item.name} added to cart`);
  };

  const increaseQuantity = (menuItemId) => {
    setCartItems(
        cartItems.map((cartItem) =>
            cartItem.menuItem.id === menuItemId
                ? { ...cartItem, quantity: cartItem.quantity + 1 }
                : cartItem
        )
    );
  };

  const decreaseQuantity = (menuItemId) => {
    setCartItems(
        cartItems
            .map((cartItem) =>
                cartItem.menuItem.id === menuItemId
                    ? { ...cartItem, quantity: cartItem.quantity - 1 }
                    : cartItem
            )
            .filter((cartItem) => cartItem.quantity > 0)
    );
  };

  const removeFromCart = (menuItemId) => {
    setCartItems(
        cartItems.filter((cartItem) => cartItem.menuItem.id !== menuItemId)
    );
  };

  const getCartTotal = () => {
    return cartItems.reduce(
        (total, cartItem) => total + cartItem.menuItem.price * cartItem.quantity,
        0
    );
  };

  const placeOrder = async () => {
    setMessage("");

    if (!customerSelectedRestaurant) {
      setMessage("Please select a restaurant first");
      return;
    }

    if (cartItems.length === 0) {
      setMessage("Cart is empty");
      return;
    }

    const orderBody = cartItems.map((cartItem) => ({
      quantity: cartItem.quantity,
      menuItem: {
        id: cartItem.menuItem.id,
      },
    }));

    try {
      const result = await createOrder(
          userId,
          customerSelectedRestaurant.id,
          selectedPaymentMethod,
          orderBody
      );

      setCartItems([]);
      setMessage(`Order placed successfully. Order ID: ${result.id}`);
      await loadCustomerOrdersPage();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadOrdersByRestaurant = async (restaurantId) => {
    if (!restaurantId) return;

    try {
      const result = await getOrdersByRestaurant(restaurantId);
      setOwnerOrders(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadOwnerOrdersPage = async () => {
    setActivePage("owner-orders");
    setMessage("");

    try {
      const restaurantResult = await getRestaurantsByOwner(userId);
      setRestaurants(restaurantResult);

      if (restaurantResult.length > 0) {
        const firstRestaurantId = restaurantResult[0].id;
        setSelectedOrderRestaurantId(firstRestaurantId);
        await loadOrdersByRestaurant(firstRestaurantId);
      } else {
        setSelectedOrderRestaurantId("");
        setOwnerOrders([]);
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadMyIncomePage = async () => {
    setActivePage("my-income");
    setMessage("");

    try {
      const restaurantResult = await getRestaurantsByOwner(userId);
      setRestaurants(restaurantResult);

      if (restaurantResult.length > 0) {
        const firstRestaurantId = restaurantResult[0].id;
        setSelectedOrderRestaurantId(firstRestaurantId);
        await loadOrdersByRestaurant(firstRestaurantId);
      } else {
        setSelectedOrderRestaurantId("");
        setOwnerOrders([]);
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleOrderRestaurantSelect = async (restaurantId) => {
    setSelectedOrderRestaurantId(restaurantId);
    setMessage("");
    await loadOrdersByRestaurant(restaurantId);
  };

  const updateOrderStatus = async (orderId, status) => {
    setMessage("");

    try {
      await updateOrderStatusApi(orderId, status);
      setMessage("Order status updated successfully");
      await loadOrdersByRestaurant(selectedOrderRestaurantId);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const updatePaymentStatus = async (orderId, paymentStatus) => {
    setMessage("");

    try {
      await updatePaymentStatusApi(orderId, paymentStatus);
      setMessage("Payment status updated successfully");
      await loadOrdersByRestaurant(selectedOrderRestaurantId);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadAvailableDeliveriesPage = async () => {
    setActivePage("available-deliveries");
    setMessage("");

    try {
      const result = await getAvailableDeliveries();
      setAvailableDeliveries(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadMyDeliveriesPage = async () => {
    setActivePage("my-deliveries");
    setMessage("");

    try {
      const result = await getOrdersByDriver(userId);
      setDriverDeliveries(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const loadDriverIncomePage = async () => {
    setActivePage("driver-income");
    setMessage("");

    try {
      const result = await getOrdersByDriver(userId);
      setDriverDeliveries(result);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const acceptDelivery = async (orderId) => {
    setMessage("");

    try {
      await assignDriverToOrder(orderId, userId);
      setMessage("Delivery accepted successfully");
      await loadAvailableDeliveriesPage();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const updateDriverDeliveryStatus = async (orderId, deliveryStatus) => {
    setMessage("");

    try {
      await updateDeliveryStatusApi(orderId, deliveryStatus);
      setMessage("Delivery status updated successfully");
      await loadMyDeliveriesPage();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const openDeleteModal = (type, target) => {
    setDeleteType(type);
    setDeleteTarget(target);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setDeleteType("");
    setDeleteTarget(null);
    setDeleteModalOpen(false);
  };

  const confirmDelete = async () => {
    if (!deleteTarget || !deleteType) return;

    setMessage("");

    try {
      if (deleteType === "restaurant") {
        await deleteRestaurant(deleteTarget.id);
        setMessage("Restaurant deleted successfully");
        await loadMyRestaurants();
      }

      if (deleteType === "admin-restaurant") {
        await deleteRestaurant(deleteTarget.id);
        setMessage("Restaurant deleted successfully");
        await loadManageRestaurantsPage();
      }

      if (deleteType === "menu-item") {
        await deleteMenuItem(deleteTarget.id);
        setMessage("Menu item deleted successfully");
        await loadMenuItemsByRestaurant(selectedRestaurantId);
      }

      if (deleteType === "category") {
        await deleteCategory(deleteTarget.id);
        setMessage("Category deleted successfully");
        await loadManageCategoriesPage();
      }

      if (deleteType === "admin-user") {
        await deleteUser(deleteTarget.id);
        setMessage("User deleted successfully");
        await loadManageUsersPage();
      }

      closeDeleteModal();
    } catch (error) {
      setMessage(error.message);
      closeDeleteModal();
    }
  };

  const renderDashboard = () => {
    const dashboardProps = {
      userName,
      userEmail,
      userRole,
      userId,
    };

    if (userRole === "RESTAURANT_OWNER") {
      return (
          <RestaurantOwnerDashboard
              {...dashboardProps}
              loadMyRestaurants={loadMyRestaurants}
              loadMyMenuItemsPage={loadMyMenuItemsPage}
              loadOwnerOrdersPage={loadOwnerOrdersPage}
              loadMyIncomePage={loadMyIncomePage}
          />
      );
    }

    if (userRole === "CUSTOMER") {
      return (
          <CustomerDashboard
              {...dashboardProps}
              loadCustomerRestaurants={loadCustomerRestaurants}
              loadCustomerOrdersPage={loadCustomerOrdersPage}
              loadCustomerPaymentsPage={loadCustomerPaymentsPage}
              setActivePage={setActivePage}
          />
      );
    }

    if (userRole === "ADMIN") {
      return (
          <AdminDashboard
              {...dashboardProps}
              loadManageUsersPage={loadManageUsersPage}
              loadManageCategoriesPage={loadManageCategoriesPage}
              loadManageRestaurantsPage={loadManageRestaurantsPage}
              loadPlatformReportsPage={loadPlatformReportsPage}
          />
      );
    }

    if (userRole === "DRIVER") {
      return (
          <DriverDashboard
              {...dashboardProps}
              loadAvailableDeliveriesPage={loadAvailableDeliveriesPage}
              loadMyDeliveriesPage={loadMyDeliveriesPage}
              loadDriverIncomePage={loadDriverIncomePage}
          />
      );
    }

    return null;
  };

  if (!token) {
    return (
        <LoginPage
            isRegister={isRegister}
            setIsRegister={setIsRegister}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            registerName={registerName}
            setRegisterName={setRegisterName}
            registerEmail={registerEmail}
            setRegisterEmail={setRegisterEmail}
            registerPassword={registerPassword}
            setRegisterPassword={setRegisterPassword}
            registerRole={registerRole}
            setRegisterRole={setRegisterRole}
            login={login}
            register={register}
            message={message}
            setMessage={setMessage}
        />
    );
  }

  return (
      <div className="dashboard">
        <Sidebar
            userRole={userRole}
            cartItems={cartItems}
            setActivePage={setActivePage}
            logout={logout}
            loadMyRestaurants={loadMyRestaurants}
            loadMyMenuItemsPage={loadMyMenuItemsPage}
            loadOwnerOrdersPage={loadOwnerOrdersPage}
            loadMyIncomePage={loadMyIncomePage}
            loadCustomerRestaurants={loadCustomerRestaurants}
            loadCustomerOrdersPage={loadCustomerOrdersPage}
            loadCustomerPaymentsPage={loadCustomerPaymentsPage}
            loadAvailableDeliveriesPage={loadAvailableDeliveriesPage}
            loadMyDeliveriesPage={loadMyDeliveriesPage}
            loadDriverIncomePage={loadDriverIncomePage}
            loadManageUsersPage={loadManageUsersPage}
            loadManageCategoriesPage={loadManageCategoriesPage}
            loadManageRestaurantsPage={loadManageRestaurantsPage}
            loadPlatformReportsPage={loadPlatformReportsPage}
        />

        <main className="content">
          {activePage === "dashboard" && renderDashboard()}

          {activePage === "manage-users" && (
              <ManageUsersPage
                  adminUsers={adminUsers}
                  userRoleFilter={userRoleFilter}
                  setUserRoleFilter={setUserRoleFilter}
                  openDeleteModal={openDeleteModal}
                  currentUserId={userId}
              />
          )}

          {activePage === "manage-categories" && (
              <ManageCategoriesPage
                  adminCategories={adminCategories}
                  categoryName={categoryName}
                  categoryDescription={categoryDescription}
                  editingCategoryId={editingCategoryId}
                  setCategoryName={setCategoryName}
                  setCategoryDescription={setCategoryDescription}
                  saveCategory={saveCategory}
                  clearCategoryForm={clearCategoryForm}
                  editCategory={editCategory}
                  openDeleteModal={openDeleteModal}
              />
          )}

          {activePage === "manage-restaurants" && (
              <ManageRestaurantsPage
                  adminRestaurants={adminRestaurants}
                  updateRestaurantStatusByAdmin={updateRestaurantStatusByAdmin}
                  openDeleteModal={openDeleteModal}
              />
          )}

          {activePage === "platform-reports" && (
              <PlatformReportsPage
                  reportUsers={reportUsers}
                  reportRestaurants={reportRestaurants}
                  reportCategories={reportCategories}
                  reportOrders={reportOrders}
                  loadPlatformReportsPage={loadPlatformReportsPage}
              />
          )}

          {activePage === "my-restaurant" && (
              <MyRestaurantPage
                  restaurants={restaurants}
                  restaurantName={restaurantName}
                  restaurantAddress={restaurantAddress}
                  restaurantPhone={restaurantPhone}
                  restaurantStatus={restaurantStatus}
                  editingRestaurantId={editingRestaurantId}
                  setRestaurantName={setRestaurantName}
                  setRestaurantAddress={setRestaurantAddress}
                  setRestaurantPhone={setRestaurantPhone}
                  setRestaurantStatus={setRestaurantStatus}
                  saveRestaurant={saveRestaurant}
                  clearRestaurantForm={clearRestaurantForm}
                  editRestaurant={editRestaurant}
                  openDeleteModal={openDeleteModal}
              />
          )}

          {activePage === "my-menu-items" && (
              <MyMenuItemsPage
                  restaurants={restaurants}
                  categories={categories}
                  menuItems={menuItems}
                  selectedRestaurantId={selectedRestaurantId}
                  menuCategoryId={menuCategoryId}
                  menuItemName={menuItemName}
                  menuItemDescription={menuItemDescription}
                  menuItemPrice={menuItemPrice}
                  menuItemImageUrl={menuItemImageUrl}
                  menuItemAvailable={menuItemAvailable}
                  editingMenuItemId={editingMenuItemId}
                  handleRestaurantSelect={handleRestaurantSelect}
                  setMenuCategoryId={setMenuCategoryId}
                  setMenuItemName={setMenuItemName}
                  setMenuItemDescription={setMenuItemDescription}
                  setMenuItemPrice={setMenuItemPrice}
                  setMenuItemImageUrl={setMenuItemImageUrl}
                  setMenuItemAvailable={setMenuItemAvailable}
                  saveMenuItem={saveMenuItem}
                  clearMenuItemForm={clearMenuItemForm}
                  editMenuItem={editMenuItem}
                  openDeleteModal={openDeleteModal}
              />
          )}

          {activePage === "owner-orders" && (
              <OwnerOrdersPage
                  restaurants={restaurants}
                  selectedOrderRestaurantId={selectedOrderRestaurantId}
                  ownerOrders={ownerOrders}
                  handleOrderRestaurantSelect={handleOrderRestaurantSelect}
                  updateOrderStatus={updateOrderStatus}
                  updatePaymentStatus={updatePaymentStatus}
              />
          )}

          {activePage === "my-income" && (
              <MyIncomePage
                  restaurants={restaurants}
                  selectedOrderRestaurantId={selectedOrderRestaurantId}
                  ownerOrders={ownerOrders}
                  handleOrderRestaurantSelect={handleOrderRestaurantSelect}
              />
          )}

          {activePage === "customer-restaurants" && (
              <CustomerRestaurantsPage
                  customerRestaurants={customerRestaurants}
                  viewCustomerMenu={viewCustomerMenu}
              />
          )}

          {activePage === "customer-menu" && (
              <CustomerMenuPage
                  customerSelectedRestaurant={customerSelectedRestaurant}
                  customerMenuItems={customerMenuItems}
                  cartItems={cartItems}
                  loadCustomerRestaurants={loadCustomerRestaurants}
                  setActivePage={setActivePage}
                  addToCart={addToCart}
              />
          )}

          {activePage === "cart" && (
              <CartPage
                  customerSelectedRestaurant={customerSelectedRestaurant}
                  cartItems={cartItems}
                  increaseQuantity={increaseQuantity}
                  decreaseQuantity={decreaseQuantity}
                  removeFromCart={removeFromCart}
                  getCartTotal={getCartTotal}
                  placeOrder={placeOrder}
                  selectedPaymentMethod={selectedPaymentMethod}
                  setSelectedPaymentMethod={setSelectedPaymentMethod}
              />
          )}

          {activePage === "customer-orders" && (
              <CustomerOrdersPage
                  customerOrders={customerOrders}
                  loadCustomerOrdersPage={loadCustomerOrdersPage}
              />
          )}

          {activePage === "payments" && (
              <PaymentsPage
                  customerOrders={customerOrders}
                  loadCustomerPaymentsPage={loadCustomerPaymentsPage}
                  payOrder={payOrder}
              />
          )}

          {activePage === "available-deliveries" && (
              <AvailableDeliveriesPage
                  availableDeliveries={availableDeliveries}
                  loadAvailableDeliveriesPage={loadAvailableDeliveriesPage}
                  acceptDelivery={acceptDelivery}
              />
          )}

          {activePage === "my-deliveries" && (
              <MyDeliveriesPage
                  driverDeliveries={driverDeliveries}
                  loadMyDeliveriesPage={loadMyDeliveriesPage}
                  updateDriverDeliveryStatus={updateDriverDeliveryStatus}
              />
          )}

          {activePage === "driver-income" && (
              <DriverIncomePage
                  driverDeliveries={driverDeliveries}
                  loadDriverIncomePage={loadDriverIncomePage}
              />
          )}

          {deleteModalOpen && (
              <ConfirmModal
                  deleteType={deleteType}
                  deleteTarget={deleteTarget}
                  closeDeleteModal={closeDeleteModal}
                  confirmDelete={confirmDelete}
              />
          )}

          {message && <h3 className="message">{message}</h3>}
        </main>
      </div>
  );
}

export default App;