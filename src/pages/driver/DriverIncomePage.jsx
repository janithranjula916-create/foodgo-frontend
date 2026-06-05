import { Wallet, Truck, CheckCircle, Clock, Package } from "lucide-react";

function DriverIncomePage({ driverDeliveries, loadDriverIncomePage }) {
    const deliveredOrders = driverDeliveries.filter(
        (order) => order.deliveryStatus === "DELIVERED"
    );

    const assignedOrders = driverDeliveries.filter(
        (order) => order.deliveryStatus === "ASSIGNED_TO_DRIVER"
    );

    const pickedUpOrders = driverDeliveries.filter(
        (order) => order.deliveryStatus === "PICKED_UP"
    );

    const today = new Date();

    const totalIncome = deliveredOrders.reduce(
        (total, order) => total + Number(order.deliveryFee || 0),
        0
    );

    const todayDeliveredOrders = deliveredOrders.filter((order) => {
        if (!order.orderDate) return false;

        const orderDate = new Date(order.orderDate);

        return (
            orderDate.getFullYear() === today.getFullYear() &&
            orderDate.getMonth() === today.getMonth() &&
            orderDate.getDate() === today.getDate()
        );
    });

    const monthlyDeliveredOrders = deliveredOrders.filter((order) => {
        if (!order.orderDate) return false;

        const orderDate = new Date(order.orderDate);

        return (
            orderDate.getFullYear() === today.getFullYear() &&
            orderDate.getMonth() === today.getMonth()
        );
    });

    const todayIncome = todayDeliveredOrders.reduce(
        (total, order) => total + Number(order.deliveryFee || 0),
        0
    );

    const monthlyIncome = monthlyDeliveredOrders.reduce(
        (total, order) => total + Number(order.deliveryFee || 0),
        0
    );

    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <Wallet size={22} />
                    <h2>My Delivery Income</h2>
                </div>

                <p className="income-rule-text">
                    Driver income is calculated from delivered orders. Delivery fee is paid by customer.
                </p>

                <button className="back-btn" onClick={loadDriverIncomePage}>
                    Refresh Income
                </button>
            </div>

            <div className="income-summary-grid">
                <div className="income-card main-income-card">
                    <div className="income-card-icon">
                        <Wallet size={26} />
                    </div>

                    <div>
                        <span>Total Delivery Income</span>
                        <h3>Rs. {totalIncome}</h3>
                        <p>All delivered orders</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Truck size={26} />
                    </div>

                    <div>
                        <span>Today Income</span>
                        <h3>Rs. {todayIncome}</h3>
                        <p>Today delivered orders</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Package size={26} />
                    </div>

                    <div>
                        <span>Monthly Income</span>
                        <h3>Rs. {monthlyIncome}</h3>
                        <p>This month delivered orders</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <CheckCircle size={26} />
                    </div>

                    <div>
                        <span>Delivered Orders</span>
                        <h3>{deliveredOrders.length}</h3>
                        <p>Orders counted for income</p>
                    </div>
                </div>
            </div>

            <div className="income-stats-grid">
                <div className="income-stat-box">
                    <CheckCircle size={22} />
                    <div>
                        <span>Delivered</span>
                        <strong>{deliveredOrders.length}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Truck size={22} />
                    <div>
                        <span>Picked Up</span>
                        <strong>{pickedUpOrders.length}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Clock size={22} />
                    <div>
                        <span>Assigned</span>
                        <strong>{assignedOrders.length}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Package size={22} />
                    <div>
                        <span>All Deliveries</span>
                        <strong>{driverDeliveries.length}</strong>
                    </div>
                </div>
            </div>

            <div className="table-card">
                <div className="section-title">
                    <Wallet size={22} />
                    <h2>Delivered Orders</h2>
                </div>

                {deliveredOrders.length === 0 ? (
                    <p className="empty-text">No delivered orders found</p>
                ) : (
                    <div className="income-order-list">
                        {deliveredOrders.map((order) => (
                            <div className="income-order-row" key={order.id}>
                                <div>
                                    <h3>Order #{order.id}</h3>
                                    <p>
                                        {order.orderDate
                                            ? order.orderDate.replace("T", " ").substring(0, 19)
                                            : "No date"}
                                    </p>
                                </div>

                                <div>
                                    <span>Restaurant</span>
                                    <strong>{order.restaurant?.name}</strong>
                                </div>

                                <div>
                                    <span>Customer</span>
                                    <strong>{order.customer?.name}</strong>
                                </div>

                                <div>
                                    <span>Delivery Status</span>
                                    <strong>{order.deliveryStatus}</strong>
                                </div>

                                <div className="income-order-amount">
                                    <span>Delivery Fee</span>
                                    <strong>Rs. {order.deliveryFee || 0}</strong>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default DriverIncomePage;