import { Store, Utensils, ShoppingCart, ClipboardList, Wallet } from "lucide-react";
import DashboardCard from "../../components/DashboardCard";
import ProfileCard from "../../components/ProfileCard";

function CustomerDashboard({
                               userName,
                               userEmail,
                               userRole,
                               userId,
                               loadCustomerRestaurants,
                               loadCustomerOrdersPage,
                               loadCustomerPaymentsPage,
                               setActivePage,
                           }) {
    return (
        <>
            <div className="topbar">
                <div>
                    <h1>Customer Dashboard</h1>
                    <p>Select restaurants, order food, make payments and track your orders</p>
                </div>
            </div>

            <ProfileCard
                userName={userName}
                userEmail={userEmail}
                userRole={userRole}
                userId={userId}
            />

            <div className="cards">
                <DashboardCard
                    onClick={loadCustomerRestaurants}
                    icon={<Store size={26} />}
                    title="Select Restaurant"
                    text="Choose a restaurant before ordering food."
                />

                <DashboardCard
                    onClick={loadCustomerRestaurants}
                    icon={<Utensils size={26} />}
                    title="View Menu Items"
                    text="Browse food items from selected restaurant."
                />

                <DashboardCard
                    onClick={() => setActivePage("cart")}
                    icon={<ShoppingCart size={26} />}
                    title="Cart / Place Order"
                    text="Review cart and place your order."
                />

                <DashboardCard
                    onClick={loadCustomerOrdersPage}
                    icon={<ClipboardList size={26} />}
                    title="My Orders"
                    text="View your order history and status."
                />

                <DashboardCard
                    onClick={loadCustomerPaymentsPage}
                    icon={<Wallet size={26} />}
                    title="Payments"
                    text="Pay unpaid orders and view paid orders."
                />
            </div>
        </>
    );
}

export default CustomerDashboard;