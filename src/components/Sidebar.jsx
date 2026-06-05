import {
    LayoutDashboard,
    Users,
    Store,
    Tags,
    BarChart3,
    Utensils,
    Package,
    Wallet,
    Truck,
    LogOut,
    ShoppingCart,
} from "lucide-react";

function Sidebar({
                     userRole,
                     cartItems,
                     setActivePage,
                     logout,
                     loadMyRestaurants,
                     loadMyMenuItemsPage,
                     loadOwnerOrdersPage,
                     loadMyIncomePage,
                     loadCustomerRestaurants,
                     loadCustomerOrdersPage,
                     loadCustomerPaymentsPage,
                     loadAvailableDeliveriesPage,
                     loadMyDeliveriesPage,
                     loadDriverIncomePage,
                     loadManageUsersPage,
                     loadManageCategoriesPage,
                     loadManageRestaurantsPage,
                     loadPlatformReportsPage,
                 }) {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">
                    <Utensils size={24} />
                </div>
                <div>
                    <h2>FoodGo</h2>
                    <p>Food delivery platform</p>
                </div>
            </div>

            <button onClick={() => setActivePage("dashboard")}>
                <LayoutDashboard size={18} />
                Dashboard
            </button>

            {userRole === "ADMIN" && (
                <>
                    <button onClick={loadManageUsersPage}>
                        <Users size={18} />
                        Manage Users
                    </button>

                    <button onClick={loadManageRestaurantsPage}>
                        <Store size={18} />
                        Manage Restaurants
                    </button>

                    <button onClick={loadManageCategoriesPage}>
                        <Tags size={18} />
                        Manage Categories
                    </button>

                    <button onClick={loadPlatformReportsPage}>
                        <BarChart3 size={18} />
                        Platform Reports
                    </button>
                </>
            )}

            {userRole === "RESTAURANT_OWNER" && (
                <>
                    <button onClick={loadMyRestaurants}>
                        <Store size={18} />
                        My Restaurant
                    </button>

                    <button onClick={loadMyMenuItemsPage}>
                        <Utensils size={18} />
                        My Menu Items
                    </button>

                    <button onClick={loadOwnerOrdersPage}>
                        <Package size={18} />
                        My Orders
                    </button>

                    <button onClick={loadMyIncomePage}>
                        <BarChart3 size={18} />
                        My Income
                    </button>
                </>
            )}

            {userRole === "CUSTOMER" && (
                <>
                    <button onClick={loadCustomerRestaurants}>
                        <Store size={18} />
                        Select Restaurant
                    </button>

                    <button onClick={loadCustomerRestaurants}>
                        <Utensils size={18} />
                        View Menu
                    </button>

                    <button onClick={() => setActivePage("cart")}>
                        <ShoppingCart size={18} />
                        Cart ({cartItems.length})
                    </button>

                    <button onClick={loadCustomerOrdersPage}>
                        <Package size={18} />
                        My Orders
                    </button>

                    <button onClick={loadCustomerPaymentsPage}>
                        <Wallet size={18} />
                        Payments
                    </button>
                </>
            )}

            {userRole === "DRIVER" && (
                <>
                    <button onClick={loadAvailableDeliveriesPage}>
                        <Truck size={18} />
                        Available Deliveries
                    </button>

                    <button onClick={loadMyDeliveriesPage}>
                        <Package size={18} />
                        My Deliveries
                    </button>

                    <button onClick={loadDriverIncomePage}>
                        <Wallet size={18} />
                        My Delivery Income
                    </button>
                </>
            )}

            <button className="logout-btn" onClick={logout}>
                <LogOut size={18} />
                Logout
            </button>
        </aside>
    );
}

export default Sidebar;