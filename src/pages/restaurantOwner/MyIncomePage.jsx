import { BarChart3, Store, Wallet, CheckCircle, Clock, XCircle } from "lucide-react";

const PLATFORM_COMMISSION_RATE = 0.1;

function MyIncomePage({
                          restaurants,
                          selectedOrderRestaurantId,
                          ownerOrders,
                          handleOrderRestaurantSelect,
                      }) {
    const incomeOrders = ownerOrders.filter(
        (order) => order.orderStatus === "COMPLETED" && order.paymentStatus === "PAID"
    );

    const pendingOrders = ownerOrders.filter((order) => order.orderStatus === "PENDING");
    const completedOrders = ownerOrders.filter((order) => order.orderStatus === "COMPLETED");
    const cancelledOrders = ownerOrders.filter((order) => order.orderStatus === "CANCELLED");

    const totalFoodRevenue = incomeOrders.reduce(
        (total, order) => total + Number(order.foodAmount ?? order.totalAmount ?? 0),
        0
    );

    const platformCommission = totalFoodRevenue * PLATFORM_COMMISSION_RATE;
    const restaurantIncome = totalFoodRevenue - platformCommission;

    const today = new Date();

    const todayIncomeOrders = incomeOrders.filter((order) => {
        if (!order.orderDate) return false;

        const orderDate = new Date(order.orderDate);

        return (
            orderDate.getFullYear() === today.getFullYear() &&
            orderDate.getMonth() === today.getMonth() &&
            orderDate.getDate() === today.getDate()
        );
    });

    const monthlyIncomeOrders = incomeOrders.filter((order) => {
        if (!order.orderDate) return false;

        const orderDate = new Date(order.orderDate);

        return (
            orderDate.getFullYear() === today.getFullYear() &&
            orderDate.getMonth() === today.getMonth()
        );
    });

    const todayRestaurantIncome =
        todayIncomeOrders.reduce(
            (total, order) => total + Number(order.foodAmount ?? order.totalAmount ?? 0),
            0
        ) *
        (1 - PLATFORM_COMMISSION_RATE);

    const monthlyRestaurantIncome =
        monthlyIncomeOrders.reduce(
            (total, order) => total + Number(order.foodAmount ?? order.totalAmount ?? 0),
            0
        ) *
        (1 - PLATFORM_COMMISSION_RATE);

    const selectedRestaurant = restaurants.find(
        (restaurant) => String(restaurant.id) === String(selectedOrderRestaurantId)
    );

    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <BarChart3 size={22} />
                    <h2>My Income</h2>
                </div>

                <p className="income-rule-text">
                    Restaurant income is calculated from completed and paid orders. Delivery fee is not included in restaurant income. Platform commission is {PLATFORM_COMMISSION_RATE * 100}% from food amount.
                </p>

                {restaurants.length === 0 ? (
                    <p className="empty-text">No restaurants found. Please add a restaurant first.</p>
                ) : (
                    <div className="management-form">
                        <select
                            value={selectedOrderRestaurantId}
                            onChange={(e) => handleOrderRestaurantSelect(e.target.value)}
                        >
                            {restaurants.map((restaurant) => (
                                <option key={restaurant.id} value={restaurant.id}>
                                    {restaurant.name}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
            </div>

            <div className="income-summary-grid">
                <div className="income-card main-income-card">
                    <div className="income-card-icon">
                        <Wallet size={26} />
                    </div>
                    <div>
                        <span>Restaurant Net Income</span>
                        <h3>Rs. {restaurantIncome.toFixed(2)}</h3>
                        <p>Food revenue after platform commission</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <BarChart3 size={26} />
                    </div>
                    <div>
                        <span>Today Income</span>
                        <h3>Rs. {todayRestaurantIncome.toFixed(2)}</h3>
                        <p>Today completed + paid food revenue</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Store size={26} />
                    </div>
                    <div>
                        <span>Monthly Income</span>
                        <h3>Rs. {monthlyRestaurantIncome.toFixed(2)}</h3>
                        <p>This month completed + paid food revenue</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <CheckCircle size={26} />
                    </div>
                    <div>
                        <span>Income Orders</span>
                        <h3>{incomeOrders.length}</h3>
                        <p>Orders counted for income</p>
                    </div>
                </div>
            </div>

            <div className="income-stats-grid">
                <div className="income-stat-box">
                    <Wallet size={22} />
                    <div>
                        <span>Food Revenue</span>
                        <strong>Rs. {totalFoodRevenue.toFixed(2)}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <XCircle size={22} />
                    <div>
                        <span>Platform Commission</span>
                        <strong>Rs. {platformCommission.toFixed(2)}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <CheckCircle size={22} />
                    <div>
                        <span>Completed Orders</span>
                        <strong>{completedOrders.length}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Clock size={22} />
                    <div>
                        <span>Pending Orders</span>
                        <strong>{pendingOrders.length}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <XCircle size={22} />
                    <div>
                        <span>Cancelled Orders</span>
                        <strong>{cancelledOrders.length}</strong>
                    </div>
                </div>

                <div className="income-stat-box">
                    <Wallet size={22} />
                    <div>
                        <span>All Restaurant Orders</span>
                        <strong>{ownerOrders.length}</strong>
                    </div>
                </div>
            </div>

            <div className="table-card">
                <div className="section-title">
                    <Wallet size={22} />
                    <h2>Income Orders</h2>
                </div>

                {selectedRestaurant && (
                    <div className="cart-restaurant-info">
                        <Store size={20} />
                        <div>
                            <strong>{selectedRestaurant.name}</strong>
                            <span>{selectedRestaurant.address}</span>
                        </div>
                    </div>
                )}

                {incomeOrders.length === 0 ? (
                    <p className="empty-text">
                        No income orders found. Complete an order and mark payment as PAID.
                    </p>
                ) : (
                    <div className="income-order-list">
                        {incomeOrders.map((order) => {
                            const foodAmount = Number(order.foodAmount ?? order.totalAmount ?? 0);
                            const commission = foodAmount * PLATFORM_COMMISSION_RATE;
                            const payout = foodAmount - commission;

                            return (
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
                                        <span>Food Amount</span>
                                        <strong>Rs. {foodAmount}</strong>
                                    </div>

                                    <div>
                                        <span>Commission</span>
                                        <strong>Rs. {commission.toFixed(2)}</strong>
                                    </div>

                                    <div>
                                        <span>Restaurant Payout</span>
                                        <strong>Rs. {payout.toFixed(2)}</strong>
                                    </div>

                                    <div className="income-order-amount">
                                        <span>Customer Paid</span>
                                        <strong>Rs. {order.totalAmount}</strong>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

export default MyIncomePage;