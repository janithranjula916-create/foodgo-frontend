import {
    Package,
    Store,
    UserRound,
    Truck,
    CheckCircle,
    Wallet,
} from "lucide-react";

function MyDeliveriesPage({
                              driverDeliveries,
                              loadMyDeliveriesPage,
                              updateDriverDeliveryStatus,
                          }) {
    const isCashOnDelivery = (paymentMethod) => {
        if (!paymentMethod) return false;

        const method = String(paymentMethod).toUpperCase();

        return (
            method === "COD" ||
            method === "CASH_ON_DELIVERY" ||
            method === "CASH ON DELIVERY"
        );
    };

    const getPaymentMethodText = (paymentMethod) => {
        return isCashOnDelivery(paymentMethod)
            ? "Cash On Delivery"
            : "Online Payment";
    };

    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <Package size={22} />
                    <h2>My Deliveries</h2>
                </div>

                <p className="income-rule-text">
                    For cash on delivery orders, collect the total amount from the customer
                    before marking the order as delivered.
                </p>

                <button className="back-btn" onClick={loadMyDeliveriesPage}>
                    Refresh Deliveries
                </button>
            </div>

            <div className="table-card">
                {driverDeliveries.length === 0 ? (
                    <p className="empty-text">No deliveries found</p>
                ) : (
                    <div className="order-list">
                        {driverDeliveries.map((order) => {
                            const isCOD = isCashOnDelivery(order.paymentMethod);
                            const canPickUp =
                                order.deliveryStatus === "ASSIGNED_TO_DRIVER";
                            const canDeliver = order.deliveryStatus === "PICKED_UP";

                            return (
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

                                            <span className={isCOD ? "status-open" : "status-closed"}>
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
                                            <strong>
                                                Rs. {order.foodAmount ?? order.totalAmount}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Delivery Fee</span>
                                            <strong>Rs. {order.deliveryFee ?? 0}</strong>
                                        </div>

                                        <div>
                                            <span>{isCOD ? "Cash to Collect" : "Total Amount"}</span>
                                            <strong>Rs. {order.totalAmount}</strong>
                                        </div>

                                        <div>
                                            <span>Payment Method</span>
                                            <strong>{getPaymentMethodText(order.paymentMethod)}</strong>
                                        </div>

                                        <div>
                                            <span>Delivery Status</span>
                                            <strong>{order.deliveryStatus}</strong>
                                        </div>
                                    </div>

                                    {isCOD && order.paymentStatus === "UNPAID" && (
                                        <div className="income-ready-note">
                                            <Wallet size={18} />
                                            Collect Rs. {order.totalAmount} from customer before
                                            delivery complete.
                                        </div>
                                    )}

                                    <div className="order-footer">
                                        {canPickUp && (
                                            <button
                                                onClick={() =>
                                                    updateDriverDeliveryStatus(order.id, "PICKED_UP")
                                                }
                                            >
                                                <Truck size={17} />
                                                Mark Picked Up
                                            </button>
                                        )}

                                        {canDeliver && (
                                            <button
                                                onClick={() =>
                                                    updateDriverDeliveryStatus(order.id, "DELIVERED")
                                                }
                                            >
                                                <CheckCircle size={17} />
                                                Mark Delivered
                                            </button>
                                        )}

                                        {order.deliveryStatus === "DELIVERED" && (
                                            <span className="status-open">DELIVERED</span>
                                        )}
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

export default MyDeliveriesPage;