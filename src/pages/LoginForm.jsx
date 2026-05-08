import { useContext, useState } from "react";
import { UserContext } from "../userContext";
import { ThemeContext } from "../themeContext";
import { useNavigate } from "react-router-dom";

export const LoginForm = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);
    const navigate = useNavigate();
    const { setUser } = useContext(UserContext);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const handleClick = () => {
        if (username === "admin" && password === "admin") {
            setUser({
                name: username,
                email: "admin@gmail.com",
                role: "Administrator"
            });
            navigate("/welcome");
        } else {
            setError(true);
        }
    };
    return (
        <div
            style={{
                backgroundColor: theme === "light" ? "white" : "#333",
                color: theme === "light" ? "black" : "white",
                minHeight: "100vh",
                padding: "20px"
            }}
        >
            <button onClick={toggleTheme}>
                Switch Theme
            </button>

            <h2>Login</h2>

            <div>
                Username:
                <input
                    type="text"
                    onChange={e => setUsername(e.target.value)}
                />
            </div>
            <div>
                Password:
                <input
                    type="password"
                    onChange={e => setPassword(e.target.value)}
                />
            </div>
            <button onClick={handleClick}>
                Login
            </button>
            {error && (
                <p style={{ color: "red" }}>
                    Wrong credentials</p>)}
        </div>
    );};