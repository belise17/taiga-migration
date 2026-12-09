
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../features/auth/authSlice";
import { toggleTheme } from "../features/ui/uiSlice";
import { Sun, Moon, LogIn, LogOut, BookOpen } from "lucide-react";

export default function Header() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const theme = useSelector((state) => state.ui.theme);

  function handleLogin() {
    const name = window.prompt("Enter your name:");
    if (name?.trim()) {
      dispatch(login({ name: name.trim() }));
    }
  }

  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-icon"><BookOpen size={22} /></div>
        <div>
          <h1>Twiga</h1>
          <p>Learn. Plan. Grow.</p>
        </div>
      </div>

      <div className="header-actions">
        <button
          className="icon-button"
          onClick={() => dispatch(toggleTheme())}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        {user ? (
          <>
            <span className="welcome">Hi, {user.name}</span>
            <button className="button button-outline" onClick={() => dispatch(logout())}>
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <button className="button button-primary" onClick={handleLogin}>
            <LogIn size={16} /> Login
          </button>
        )}
      </div>
    </header>
  );
}
