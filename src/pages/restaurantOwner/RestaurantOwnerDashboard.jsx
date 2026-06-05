import { Building2, Utensils, Package, BarChart3 } from "lucide-react";
import DashboardCard from "../../components/DashboardCard";
import ProfileCard from "../../components/ProfileCard";

function RestaurantOwnerDashboard({
                                      userName,
                                      userEmail,
                                      userRole,
                                      userId,
                                      loadMyRestaurants,
                                      loadMyMenuItemsPage,
                                      loadOwnerOrdersPage,
                                      loadMyIncomePage,
                                  }) {
    return (
        <>
            <div className="topbar">
                <div>
                    <h1>Restaurant Owner Dashboard</h1>
                    <p>Manage your restaurants, menu items, orders and income</p>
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
                    onClick={loadMyRestaurants}
                    icon={<Building2 size={26} />}
                    title="Add / Manage My Restaurant"
                    text="Create and manage restaurants owned by you."
                />

                <DashboardCard
                    onClick={loadMyMenuItemsPage}
                    icon={<Utensils size={26} />}
                    title="Manage My Menu Items"
                    text="Add, update, or delete food items."
                />

                <DashboardCard
                    onClick={loadOwnerOrdersPage}
                    icon={<Package size={26} />}
                    title="View My Orders"
                    text="View and update orders for your restaurant."
                />

                <DashboardCard
                    onClick={loadMyIncomePage}
                    icon={<BarChart3 size={26} />}
                    title="Daily / Monthly Income"
                    text="Track your completed and paid order income."
                />
            </div>
        </>
    );
}

export default RestaurantOwnerDashboard;