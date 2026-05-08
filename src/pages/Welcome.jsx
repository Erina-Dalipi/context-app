import { useContext } from "react";
import { UserContext } from "../userContext";
import { ThemeContext } from "../themeContext";
import { useNavigate, Link } from "react-router-dom";
export const Welcome = () => {
    const { user, setUser } = useContext(UserContext);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const navigate = useNavigate();
    const handleLogout = () => {
        setUser(null);
        navigate("/");
    };
    return (
        <div
            style={{
                backgroundColor: theme === "light" ? "white" : "#333",
                color: theme === "light" ? "black" : "white",
                minHeight: "100vh",
                padding: "20px"
            }}
        ><button onClick={toggleTheme}>
                Switch Theme
            </button>
            {user ? (
                <><h2>Welcome, {user.name}</h2>
                    <p>Email: {user.email}</p>
                    <p>Role: {user.role}</p>
                    <Link to="/profile">
                        Go to Profile
                    </Link>
                    <br />
                    <br />
                    <button onClick={handleLogout}>
                        Logout
                    </button></>) : (
                <h3>No user logged in</h3>
            )}
        </div>
    );};