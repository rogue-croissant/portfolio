import { useState } from "react";
import { ThemeContext } from "./ThemeContext";

export const ThemeProvider = ({ children }) => {

    const [theme, setTheme] = useState("day");

    const toggleTheme = () => {
        setTheme(prev => prev === "day" ? "night" : "day");
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};