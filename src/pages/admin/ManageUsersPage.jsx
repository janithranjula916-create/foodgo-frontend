import { Users, Trash2, ShieldCheck } from "lucide-react";

function ManageUsersPage({
                             adminUsers,
                             userRoleFilter,
                             setUserRoleFilter,
                             openDeleteModal,
                             currentUserId,
                         }) {
    const filteredUsers =
        userRoleFilter === "ALL"
            ? adminUsers
            : adminUsers.filter((user) => user.role === userRoleFilter);

    const roleCounts = {
        ALL: adminUsers.length,
        ADMIN: adminUsers.filter((user) => user.role === "ADMIN").length,
        CUSTOMER: adminUsers.filter((user) => user.role === "CUSTOMER").length,
        RESTAURANT_OWNER: adminUsers.filter(
            (user) => user.role === "RESTAURANT_OWNER"
        ).length,
        DRIVER: adminUsers.filter((user) => user.role === "DRIVER").length,
    };

    return (
        <div>
            <div className="table-card">
                <div className="section-title">
                    <Users size={22} />
                    <h2>Manage Users</h2>
                </div>

                <p className="income-rule-text">
                    View platform users and delete test users. Admin users cannot be
                    deleted from this page.
                </p>

                <div className="management-form">
                    <select
                        value={userRoleFilter}
                        onChange={(e) => setUserRoleFilter(e.target.value)}
                    >
                        <option value="ALL">All Users ({roleCounts.ALL})</option>
                        <option value="ADMIN">Admins ({roleCounts.ADMIN})</option>
                        <option value="CUSTOMER">Customers ({roleCounts.CUSTOMER})</option>
                        <option value="RESTAURANT_OWNER">
                            Restaurant Owners ({roleCounts.RESTAURANT_OWNER})
                        </option>
                        <option value="DRIVER">Drivers ({roleCounts.DRIVER})</option>
                    </select>
                </div>
            </div>

            <div className="income-summary-grid">
                <div className="income-card main-income-card">
                    <div className="income-card-icon">
                        <Users size={26} />
                    </div>
                    <div>
                        <span>Total Users</span>
                        <h3>{roleCounts.ALL}</h3>
                        <p>All registered platform users</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <ShieldCheck size={26} />
                    </div>
                    <div>
                        <span>Admins</span>
                        <h3>{roleCounts.ADMIN}</h3>
                        <p>System administrators</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Users size={26} />
                    </div>
                    <div>
                        <span>Customers</span>
                        <h3>{roleCounts.CUSTOMER}</h3>
                        <p>Food ordering users</p>
                    </div>
                </div>

                <div className="income-card">
                    <div className="income-card-icon">
                        <Users size={26} />
                    </div>
                    <div>
                        <span>Drivers</span>
                        <h3>{roleCounts.DRIVER}</h3>
                        <p>Delivery riders</p>
                    </div>
                </div>
            </div>

            <div className="table-card">
                <div className="section-title">
                    <Users size={22} />
                    <h2>User List</h2>
                </div>

                {filteredUsers.length === 0 ? (
                    <p className="empty-text">No users found</p>
                ) : (
                    <table>
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>User Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {filteredUsers.map((user) => {
                            const isAdmin = user.role === "ADMIN";
                            const isCurrentUser = String(user.id) === String(currentUserId);
                            const deleteDisabled = isAdmin || isCurrentUser;

                            return (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>
                      <span
                          className={
                              user.role === "ADMIN"
                                  ? "status-open"
                                  : "status-closed"
                          }
                      >
                        {user.role}
                      </span>
                                    </td>
                                    <td>
                                        {deleteDisabled ? (
                                            <span className="status-open">
                          Protected
                        </span>
                                        ) : (
                                            <button
                                                className="delete-btn"
                                                onClick={() => openDeleteModal("admin-user", user)}
                                            >
                                                <Trash2 size={15} />
                                                Delete
                                            </button>
                                        )}
                                    </td>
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

export default ManageUsersPage;