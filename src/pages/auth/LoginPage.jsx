import { useState } from "react";
import { Utensils, Eye, EyeOff } from "lucide-react";

function LoginPage({
                       isRegister,
                       setIsRegister,
                       email,
                       setEmail,
                       password,
                       setPassword,
                       registerName,
                       setRegisterName,
                       registerEmail,
                       setRegisterEmail,
                       registerPassword,
                       setRegisterPassword,
                       registerRole,
                       setRegisterRole,
                       login,
                       register,
                       message,
                       setMessage,
                   }) {
    const [showLoginPassword, setShowLoginPassword] = useState(false);
    const [showRegisterPassword, setShowRegisterPassword] = useState(false);

    return (
        <div className="page">
            <div className="login-card">
                <div className="login-logo">
                    <Utensils size={34} />
                </div>

                <h1>FoodGo</h1>
                <p>Multi-Restaurant Food Ordering Platform</p>

                <div className="auth-tabs">
                    <button
                        type="button"
                        className={!isRegister ? "active-tab" : ""}
                        onClick={() => {
                            setIsRegister(false);
                            setMessage("");
                        }}
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        className={isRegister ? "active-tab" : ""}
                        onClick={() => {
                            setIsRegister(true);
                            setMessage("");
                        }}
                    >
                        Register
                    </button>
                </div>

                {!isRegister ? (
                    <form onSubmit={login}>
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <label>Password</label>
                        <div className="password-field">
                            <input
                                type={showLoginPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <button
                                type="button"
                                className="password-eye-btn"
                                onClick={() => setShowLoginPassword(!showLoginPassword)}
                            >
                                {showLoginPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>

                        <button type="submit">Login</button>
                    </form>
                ) : (
                    <form onSubmit={register}>
                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={registerName}
                            onChange={(e) => setRegisterName(e.target.value)}
                        />

                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={registerEmail}
                            onChange={(e) => setRegisterEmail(e.target.value)}
                        />

                        <label>Password</label>
                        <div className="password-field">
                            <input
                                type={showRegisterPassword ? "text" : "password"}
                                placeholder="Enter password"
                                value={registerPassword}
                                onChange={(e) => setRegisterPassword(e.target.value)}
                            />

                            <button
                                type="button"
                                className="password-eye-btn"
                                onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                            >
                                {showRegisterPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>

                        <label>Register As</label>
                        <select
                            value={registerRole}
                            onChange={(e) => setRegisterRole(e.target.value)}
                        >
                            <option value="CUSTOMER">Customer</option>
                            <option value="RESTAURANT_OWNER">Restaurant Owner</option>
                            <option value="DRIVER">Delivery Rider</option>
                        </select>

                        <button type="submit">Create Account</button>
                    </form>
                )}

                {message && <h3 className="message">{message}</h3>}
            </div>
        </div>
    );
}

export default LoginPage;