import { Package, ClipboardList, Store, UserRound } from "lucide-react";

function CustomerOrdersPage({ customerOrders, loadCustomerOrdersPage }) {
    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <Package size={22} />
                    <h2>My Orders</h2>
                </div>

                <button className="back-btn" onClick={loadCustomerOrdersPage}>
                    Refresh Orders
                </button>
            </div>

            <div className="table-card">
                <div className="section-title">
                    <ClipboardList size={22} />
                    <h2>Order History</h2>
                </div>

                {customerOrders.length === 0 ? (
                    <p className="empty-text">No orders found</p>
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
                    <span className={`order-status ${order.orderStatus?.toLowerCase()}`}>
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
                                    </div>
                                </div>

                                <div className="order-customer">
                                    <Store size={20} />
                                    <div>
                                        <strong>{order.restaurant?.name}</strong>
                                        <span>{order.restaurant?.address}</span>
                                    </div>
                                </div>

                                <div className="order-customer">
                                    <UserRound size={20} />
                                    <div>
                                        <strong>{order.customer?.name}</strong>
                                        <span>{order.customer?.email}</span>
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
                                        <span>Total Paid / Payable</span>
                                        <strong>Rs. {order.totalAmount}</strong>
                                    </div>

                                    <div className="order-status-group">
                    <span className={`order-status ${order.orderStatus?.toLowerCase()}`}>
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
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default CustomerOrdersPage;