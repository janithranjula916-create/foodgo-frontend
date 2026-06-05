import {
    BarChart3,
    Users,
    Store,
    Tags,
    Package,
    Wallet,
    CheckCircle,
    Clock,
    XCircle,
    Truck,
    Percent,
} from "lucide-react";

const PLATFORM_COMMISSION_RATE = 0.1;

function PlatformReportsPage({
                                 reportUsers,
                                 reportRestaurants,
                                 reportCategories,
                                 reportOrders,
                                 loadPlatformReportsPage,
                             }) {
    const totalUsers = reportUsers.length;
    const totalRestaurants = reportRestaurants.length;
    const totalCategories = reportCategories.length;
    const totalOrders = reportOrders.length;

    const totalCustomers = reportUsers.filter(
        (user) => user.role === "CUSTOMER"
    ).length;

    const totalOwners = reportUsers.filter(
        (user) => user.role === "RESTAURANT_OWNER"
    ).length;

    const totalDrivers = reportUsers.filter(
        (user) => user.role === "DRIVER"
    ).length;

    const totalAdmins = reportUsers.filter(
        (user) => user.role === "ADMIN"
    ).length;

    const openRestaurants = reportRestaurants.filter(
        (restaurant) => restaurant.status === "OPEN"
    ).length;

    const closedRestaurants = reportRestaurants.filter(
        (restaurant) => restaurant.status === "CLOSED"
    ).length;

    const paidOrders = reportOrders.filter(
        (order) => order.paymentStatus === "PAID"
    );

    const unpaidOrders = reportOrders.filter(
        (order) => order.paymentStatus === "UNPAID"
    );

    const pendingOrders = reportOrders.filter(
        (order) => order.orderStatus === "PENDING"
    );

    const completedOrders = reportOrders.filter(
        (order) => order.orderStatus === "COMPLETED"
    );

    const cancelledOrders = reportOrders.filter(
        (order) => order.orderStatus === "CANCELLED"
    );

    const readyOrders = reportOrders.filter(
        (order) => order.orderStatus === "READY"
    );

    const deliveredOrders = reportOrders.filter(
        (order) => order.deliveryStatus === "DELIVERED"
    );

    const totalCustomerPayments = paidOrders.reduce(
        (total, order) => total + Number(order.totalAmount || 0),
        0
    );

    const totalFoodRevenue = paidOrders.reduce(
        (total, order) => total + Number(order.foodAmount ?? order.totalAmount ?? 0),
        0
    );

    const totalDeliveryFeesCollected = paidOrders.reduce(
        (total, order) => total + Number(order.deliveryFee || 0),
        0
    );

    const platformCommission = totalFoodRevenue * PLATFORM_COMMISSION_RATE;

    const restaurantPayout = totalFoodRevenue - platformCommission;

    const driverPayout = deliveredOrders.reduce(
        (total, order) => total + Number(order.deliveryFee || 0),
        0
    );

    const platformNetIncome = platformCommission;

    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <BarChart3 size={22} />
                    <h2>Platform Reports</h2>
                </div>

                <p className="income-rule-text">
                    Customer pays food amount plus delivery fee. Platform commission is
                    calculated from food amount only. Driver payout comes from delivery
                    fees paid by customers.
                </p>

                <button className="back-btn" onClick={loadPlatformReportsPage}>
                    Refresh Reports
                </button>
            </div>

            <div className="income-summary-grid">
                <div className="income-card main-income-card">
                    <div className="income-card-icon">
                        <Wallet size={26} />
                    </div>

                    <div>
                        <span>Total Customer Payments</span>
                        <h3>Rs. {totalCustomerPayments}</h3>
                        <p>Food amount + delivery fee from paid orders</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Percent size={26} />
                    </div>

                    <div>
                        <span>Platform Commission</span>
                        <h3>Rs. {platformCommission.toFixed(2)}</h3>
                        <p>{PLATFORM_COMMISSION_RATE * 100}% from food amount only</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Store size={26} />
                    </div>

                    <div>
                        <span>Restaurant Payout</span>
                        <h3>Rs. {restaurantPayout.toFixed(2)}</h3>
                        <p>Food revenue after platform commission</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Wallet size={26} />
                    </div>

                    <div>
                        <span>Platform Net Income</span>
                        <h3>Rs. {platformNetIncome.toFixed(2)}</h3>
                        <p>Platform commission only</p>
                    </div>
                </div>
            </div>

            <div className="income-summary-grid">
                <div className="income-card">
                    <div className="income-card-icon">
                        <Wallet size={26} />
                    </div>

                    <div>
                        <span>Food Revenue</span>
                        <h3>Rs. {totalFoodRevenue}</h3>
                        <p>Total food amount from paid orders</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Truck size={26} />
                    </div>

                    <div>
                        <span>Delivery Fees Collected</span>
                        <h3>Rs. {totalDeliveryFeesCollected}</h3>
                        <p>Delivery fees paid by customers</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Truck size={26} />
                    </div>

                    <div>
                        <span>Driver Payout</span>
                        <h3>Rs. {driverPayout}</h3>
                        <p>Delivery fee payout for delivered orders</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Package size={26} />
                    </div>

                    <div>
                        <span>Total Orders</span>
                        <h3>{totalOrders}</h3>
                        <p>All customer orders</p>
                    </div>
                </div>
            </div>

            <div className="income-stats-grid">
                <div className="income-stat-box">
                    <Users size={22} />
                    <div>
                        <span>Total Users</span>
                        <strong>{totalUsers}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Users size={22} />
                    <div>
                        <span>Customers</span>
                        <strong>{totalCustomers}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Store size={22} />
                    <div>
                        <span>Restaurant Owners</span>
                        <strong>{totalOwners}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Truck size={22} />
                    <div>
                        <span>Drivers</span>
                        <strong>{totalDrivers}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Users size={22} />
                    <div>
                        <span>Admins</span>
                        <strong>{totalAdmins}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Store size={22} />
                    <div>
                        <span>Total Restaurants</span>
                        <strong>{totalRestaurants}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <CheckCircle size={22} />
                    <div>
                        <span>Open Restaurants</span>
                        <strong>{openRestaurants}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <XCircle size={22} />
                    <div>
                        <span>Closed Restaurants</span>
                        <strong>{closedRestaurants}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Tags size={22} />
                    <div>
                        <span>Categories</span>
                        <strong>{totalCategories}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <CheckCircle size={22} />
                    <div>
                        <span>Paid Orders</span>
                        <strong>{paidOrders.length}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Clock size={22} />
                    <div>
                        <span>Unpaid Orders</span>
                        <strong>{unpaidOrders.length}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Truck size={22} />
                    <div>
                        <span>Delivered Orders</span>
                        <strong>{deliveredOrders.length}</strong>
                    </div>
                </div>
            </div>

            <div className="income-summary-grid">
                <div className="income-card">
                    <div className="income-card-icon">
                        <Clock size={26} />
                    </div>

                    <div>
                        <span>Pending Orders</span>
                        <h3>{pendingOrders.length}</h3>
                        <p>Orders waiting for restaurant action</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Package size={26} />
                    </div>

                    <div>
                        <span>Ready Orders</span>
                        <h3>{readyOrders.length}</h3>
                        <p>Ready for driver pickup</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <CheckCircle size={26} />
                    </div>

                    <div>
                        <span>Completed Orders</span>
                        <h3>{completedOrders.length}</h3>
                        <p>Completed platform orders</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <XCircle size={26} />
                    </div>

                    <div>
                        <span>Cancelled Orders</span>
                        <h3>{cancelledOrders.length}</h3>
                        <p>Cancelled platform orders</p>
                    </div>
                </div>
            </div>

            <div className="table-card">
                <div className="section-title">
                    <Package size={22} />
                    <h2>Recent Orders</h2>
                </div>

                {reportOrders.length === 0 ? (
                    <p className="empty-text">No orders found</p>
                ) : (
                    <table>
                        <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Restaurant</th>
                            <th>Food Amount</th>
                            <th>Delivery Fee</th>
                            <th>Total Paid</th>
                            <th>Commission</th>
                            <th>Restaurant Payout</th>
                            <th>Driver Payout</th>
                            <th>Order Status</th>
                            <th>Payment</th>
                            <th>Delivery</th>
                        </tr>
                        </thead>

                        <tbody>
                        {reportOrders.slice(0, 10).map((order) => {
                            const foodAmount = Number(order.foodAmount ?? order.totalAmount ?? 0);
                            const deliveryFee = Number(order.deliveryFee || 0);
                            const totalPaid = Number(order.totalAmount || 0);

                            const orderCommission =
                                order.paymentStatus === "PAID"
                                    ? foodAmount * PLATFORM_COMMISSION_RATE
                                    : 0;

                            const orderRestaurantPayout =
                                order.paymentStatus === "PAID"
                                    ? foodAmount - orderCommission
                                    : 0;

                            const orderDriverPayout =
                                order.deliveryStatus === "DELIVERED" ? deliveryFee : 0;

                            return (
                                <tr key={order.id}>
                                    <td>{order.id}</td>
                                    <td>{order.customer?.name || "N/A"}</td>
                                    <td>{order.restaurant?.name || "N/A"}</td>
                                    <td>Rs. {foodAmount}</td>
                                    <td>Rs. {deliveryFee}</td>
                                    <td>Rs. {totalPaid}</td>
                                    <td>Rs. {orderCommission.toFixed(2)}</td>
                                    <td>Rs. {orderRestaurantPayout.toFixed(2)}</td>
                                    <td>Rs. {orderDriverPayout}</td>
                                    <td>
                      <span
                          className={`order-status ${order.orderStatus?.toLowerCase()}`}
                      >
                        {order.orderStatus}
                      </span>
                                    </td>
                                    <td>
                      <span
                          className={
                              order.paymentStatus === "PAID"
                                  ? "status-open"
                                  : "status-closed"
                          }
                      >
                        {order.paymentStatus}
                      </span>
                                    </td>
                                    <td>{order.deliveryStatus || "N/A"}</td>
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default PlatformReportsPage;