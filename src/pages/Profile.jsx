import { useContext } from "react";
import { UserContext } from "../userContext";
import { ThemeContext } from "../themeContext";
export const Profile = () => {
    const { user } = useContext(UserContext);
    const { theme, toggleTheme } = useContext(ThemeContext);
    return (
        <div
            style={{
                backgroundColor: theme === "light" ? "white" : "#333",
                color: theme === "light" ? "black" : "white",
                minHeight: "100vh",
                padding: "20px"
            }}>
            <button onClick={toggleTheme}>
                Switch Theme
            </button>
            <h2>Profile Page</h2>
            {user ? (
                <><p>Name: {user.name}</p>
                    <p>Email: {user.email}</p>
                    <p>Role: {user.role}</p></>) : (<p>No user data available</p>)}</div>
    );
};