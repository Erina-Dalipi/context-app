import { Route, Routes } from "react-router-dom";
import { LoginForm } from "./pages/LoginForm";
import { Welcome } from "./pages/Welcome";
import { Profile } from "./pages/Profile";
import { UserProvider } from "./userContext";
import { ThemeProvider } from "./themeContext";
function App() {
  return (
      <ThemeProvider>
        <UserProvider>
          <Routes>
            <Route path="/" element={<LoginForm />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </UserProvider>
      </ThemeProvider>
  );}
export default App;