import { Link } from "react-router";
import { useTheme } from "../hooks/useTheme";

export default function Header() {
  const [theme, setTheme] = useTheme();

  return (
    <header className=" shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Title */}
        <h2 className="text-xl font-bold tracking-wide">
          <Link to="/" className=" transition-colors">
            Where in the world?
          </Link>
        </h2>

        {/* Theme Changer Placeholder */}
        <button
          className="flex items-center gap-2 text-sm font-medium hover:scale-105 transition-transform border py-2 px-4 rounded-full"
          styles={{
            backgroundColor: "var(--text-color)",
            color: "var(--bg-color)",
          }}
          onClick={() => {
            {
              setTheme(theme === "light" ? "dark" : "light");
            }
          }}
        >
          {theme === 'light' && <i className="fa-solid fa-moon"></i>}
          {theme === 'dark' && <i className="fa-solid fa-sun "></i>}
          {theme === "light" ? "Dark" : "Light"} Theme
        </button>
      </div>
    </header>
  );
}
