import { Truck, Package, ClipboardList, Wallet } from "lucide-react";
import DashboardCard from "../../components/DashboardCard";
import ProfileCard from "../../components/ProfileCard";

function DriverDashboard({
                             userName,
                             userEmail,
                             userRole,
                             userId,
                             loadAvailableDeliveriesPage,
                             loadMyDeliveriesPage,
                             loadDriverIncomePage,
                         }) {
    return (
        <>
            <div className="topbar">
                <div>
                    <h1>Driver Dashboard</h1>
                    <p>Accept deliveries, update pickup status and complete delivery orders</p>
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
                    onClick={loadAvailableDeliveriesPage}
                    icon={<Truck size={26} />}
                    title="Available Deliveries"
                    text="View READY orders and accept deliveries."
                />

                <DashboardCard
                    onClick={loadMyDeliveriesPage}
                    icon={<Package size={26} />}
                    title="My Deliveries"
                    text="View assigned deliveries and update progress."
                />

                <DashboardCard
                    onClick={loadMyDeliveriesPage}
                    icon={<ClipboardList size={26} />}
                    title="Delivery Status"
                    text="Update assigned orders as picked up or delivered."
                />

                <DashboardCard
                    onClick={loadDriverIncomePage}
                    icon={<Wallet size={26} />}
                    title="My Delivery Income"
                    text="View income from delivered orders."
                />
            </div>
        </>
    );
}

export default DriverDashboard;