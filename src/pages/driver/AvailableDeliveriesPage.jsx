import { Truck, Store, UserRound, Package } from "lucide-react";

function AvailableDeliveriesPage({
                                     availableDeliveries,
                                     loadAvailableDeliveriesPage,
                                     acceptDelivery,
                                 }) {
    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <Truck size={22} />
                    <h2>Available Deliveries</h2>
                </div>

                <p className="income-rule-text">
                    Orders appear here when restaurant owner changes order status to READY.
                </p>

                <button className="back-btn" onClick={loadAvailableDeliveriesPage}>
                    Refresh Available Deliveries
                </button>
            </div>

            <div className="table-card">
                <div className="section-title">
                    <Package size={22} />
                    <h2>Ready For Pickup</h2>
                </div>

                {availableDeliveries.length === 0 ? (
                    <p className="empty-text">No available deliveries found</p>
                ) : (
                    <div className="order-list">
                        {availableDeliveries.map((order) => (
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

                                        <span className="status-open">
                      {order.deliveryStatus || "READY_FOR_PICKUP"}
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
                                        <span>Total Amount</span>
                                        <strong>Rs. {order.totalAmount}</strong>
                                    </div>

                                    <button onClick={() => acceptDelivery(order.id)}>
                                        <Truck size={17} />
                                        Accept Delivery
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default AvailableDeliveriesPage;