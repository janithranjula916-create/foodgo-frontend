import { Users, Store, Tags, BarChart3 } from "lucide-react";
import DashboardCard from "../../components/DashboardCard";
import ProfileCard from "../../components/ProfileCard";

function AdminDashboard({
                            userName,
                            userEmail,
                            userRole,
                            userId,
                            loadManageUsersPage,
                            loadManageCategoriesPage,
                            loadManageRestaurantsPage,
                            loadPlatformReportsPage,
                        }) {
    return (
        <>
            <div className="topbar">
                <div>
                    <h1>Admin Dashboard</h1>
                    <p>Manage users, restaurants, categories and platform reports</p>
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
                    onClick={loadManageUsersPage}
                    icon={<Users size={26} />}
                    title="Manage Users"
                    text="View users, roles and delete test users."
                />

                <DashboardCard
                    onClick={loadManageRestaurantsPage}
                    icon={<Store size={26} />}
                    title="Manage Restaurants"
                    text="View, open, close, or delete restaurants."
                />

                <DashboardCard
                    onClick={loadManageCategoriesPage}
                    icon={<Tags size={26} />}
                    title="Manage Categories"
                    text="Create, update, or delete food categories."
                />

                <DashboardCard
                    onClick={loadPlatformReportsPage}
                    icon={<BarChart3 size={26} />}
                    title="Platform Reports"
                    text="View platform-level reports and statistics."
                />
            </div>
        </>
    );
}

export default AdminDashboard;