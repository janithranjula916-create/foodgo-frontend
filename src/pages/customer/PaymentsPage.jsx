import { Wallet, Package, Store, CheckCircle, Clock } from "lucide-react";

function PaymentsPage({ customerOrders, loadCustomerPaymentsPage }) {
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

    const paidOrders = customerOrders.filter(
        (order) => order.paymentStatus === "PAID"
    );

    const unpaidOrders = customerOrders.filter(
        (order) => order.paymentStatus === "UNPAID"
    );

    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <Wallet size={22} />
                    <h2>Payment History</h2>
                </div>

                <p className="income-rule-text">
                    Payment method is selected from the cart checkout. This page shows
                    payment history, payment status, and payment method.
                </p>

                <button className="back-btn" onClick={loadCustomerPaymentsPage}>
                    Refresh Payment History
                </button>
            </div>

            <div className="income-summary-grid">
                <div className="income-card main-income-card">
                    <div className="income-card-icon">
                        <Wallet size={26} />
                    </div>

                    <div>
                        <span>Total Orders</span>
                        <h3>{customerOrders.length}</h3>
                        <p>All orders placed by customer</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <CheckCircle size={26} />
                    </div>

                    <div>
                        <span>Paid Orders</span>
                        <h3>{paidOrders.length}</h3>
                        <p>Online paid or completed COD orders</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Clock size={26} />
                    </div>

                    <div>
                        <span>Unpaid Orders</span>
                        <h3>{unpaidOrders.length}</h3>
                        <p>Cash on delivery orders before delivery</p>
                    </div>
                </div>
            </div>

            <div className="table-card">
                <div className="section-title">
                    <Package size={22} />
                    <h2>All Payment Records</h2>
                </div>

                {customerOrders.length === 0 ? (
                    <p className="empty-text">No payment history found</p>
                ) : (
                    <div className="order-list">
                        {customerOrders.map((order) => (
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
                                    <Store size={20} />
                                    <div>
                                        <strong>{order.restaurant?.name || "N/A"}</strong>
                                        <span>{order.restaurant?.address || "N/A"}</span>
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
                                </div>

                                {order.paymentMethod === "COD" &&
                                    order.paymentStatus === "UNPAID" && (
                                        <div className="income-ready-note">
                                            Cash on delivery selected. Payment will be marked as PAID
                                            after driver completes delivery.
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

export default PaymentsPage;