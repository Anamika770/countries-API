import Header from "./components/Header";
import { Outlet } from "react-router";
import ThemeProvider, { ThemeContext } from "./contexts/ThemeContext";
import { useContext } from "react";
import "./App.css";
import './theme.css'

const App = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-100 transition-colors ">
        <Header />
        <main className="p-6 min-h-[90.3vh]" >
          <Outlet />
        </main>
      </div>
    </ThemeProvider>
  );
};

export default App;
