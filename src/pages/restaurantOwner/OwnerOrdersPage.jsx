import { Package, ClipboardList, UserRound } from "lucide-react";

function OwnerOrdersPage({
                             restaurants,
                             selectedOrderRestaurantId,
                             ownerOrders,
                             handleOrderRestaurantSelect,
                             updateOrderStatus,
                             updatePaymentStatus,
                         }) {
    const orderStatuses = [
        "PENDING",
        "ACCEPTED",
        "PREPARING",
        "READY",
        "COMPLETED",
        "CANCELLED",
    ];

    const paymentStatuses = ["UNPAID", "PAID"];

    const sortedOwnerOrders = [...ownerOrders].sort((a, b) => {
        const dateA = a.orderDate ? new Date(a.orderDate) : new Date(0);
        const dateB = b.orderDate ? new Date(b.orderDate) : new Date(0);

        return dateB - dateA;
    });

    const getPaymentMethodText = (method) => {
        if (method === "COD" || method === "CASH_ON_DELIVERY") {
            return "Cash On Delivery";
        }

        return "Online Payment";
    };

    const getPaymentMethodClass = (method) => {
        if (method === "COD" || method === "CASH_ON_DELIVERY") {
            return "status-open";
        }

        return "status-closed";
    };

    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <Package size={22} />
                    <h2>My Orders</h2>
                </div>

                {restaurants.length === 0 ? (
                    <p className="empty-text">
                        No restaurants found. Please add a restaurant first.
                    </p>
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

            <div className="table-card">
                <div className="section-title">
                    <ClipboardList size={22} />
                    <h2>Restaurant Orders</h2>
                </div>

                {sortedOwnerOrders.length === 0 ? (
                    <p className="empty-text">No orders found for this restaurant</p>
                ) : (
                    <div className="order-list">
                        {sortedOwnerOrders.map((order) => (
                            <div className="order-card" key={order.id}>
                                <div className="order-header">
                                    <div>
                                        <h3>Order #{order.id}</h3>
                                        <p>
                                            {order.orderDate
                                                ? order.orderDate.replace("T", " ").substring(0, 19)
                                                : "No date"}
                                        </p>
                                    </div>

                                    <div className="order-status-group">
                    <span
                        className={`order-status ${order.orderStatus?.toLowerCase()}`}
                    >
                      {order.orderStatus}
                    </span>

                                        <span
                                            className={
                                                order.paymentStatus === "PAID"
                                                    ? "status-open"
                                                    : "status-closed"
                                            }
                                        >
                      {order.paymentStatus}
                    </span>

                                        <span className={getPaymentMethodClass(order.paymentMethod)}>
                      {getPaymentMethodText(order.paymentMethod)}
                    </span>
                                    </div>
                                </div>

                                <div className="order-customer">
                                    <UserRound size={20} />
                                    <div>
                                        <strong>{order.customer?.name || "N/A"}</strong>
                                        <span>{order.customer?.email || "N/A"}</span>
                                    </div>
                                </div>

                                <div className="order-items">
                                    {order.orderItems?.map((item) => (
                                        <div className="order-item-row" key={item.id}>
                                            <span>{item.menuItem?.name}</span>
                                            <small>Qty: {item.quantity}</small>
                                            <strong>Rs. {item.subTotal}</strong>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-footer">
                                    <div>
                                        <span>Food Amount</span>
                                        <strong>Rs. {order.foodAmount ?? order.totalAmount}</strong>
                                    </div>

                                    <div>
                                        <span>Delivery Fee</span>
                                        <strong>Rs. {order.deliveryFee ?? 0}</strong>
                                    </div>

                                    <div>
                                        <span>Total Amount</span>
                                        <strong>Rs. {order.totalAmount}</strong>
                                    </div>

                                    <div>
                                        <span>Payment Method</span>
                                        <strong>{getPaymentMethodText(order.paymentMethod)}</strong>
                                    </div>

                                    <div className="order-update-group">
                                        <div className="order-update">
                                            <label>Order Status</label>
                                            <select
                                                value={order.orderStatus}
                                                onChange={(e) =>
                                                    updateOrderStatus(order.id, e.target.value)
                                                }
                                            >
                                                {orderStatuses.map((status) => (
                                                    <option key={status} value={status}>
                                                        {status}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="order-update">
                                            <label>Payment Status</label>
                                            <select
                                                value={order.paymentStatus}
                                                onChange={(e) =>
                                                    updatePaymentStatus(order.id, e.target.value)
                                                }
                                            >
                                                {paymentStatuses.map((status) => (
                                                    <option key={status} value={status}>
                                                        {status}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {(order.paymentMethod === "COD" ||
                                        order.paymentMethod === "CASH_ON_DELIVERY") &&
                                    order.paymentStatus === "UNPAID" && (
                                        <div className="income-ready-note">
                                            Cash on delivery order. Driver must collect cash from
                                            customer during delivery.
                                        </div>
                                    )}

                                {order.orderStatus === "COMPLETED" &&
                                    order.paymentStatus === "PAID" && (
                                        <div className="income-ready-note">
                                            This order is counted for income.
                                        </div>
                                    )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default OwnerOrdersPage;