import useTheme from "../hooks/useTheme";
import ThemeContext from "./ThemeContext";

function ThemeProvider({ children }) {
    const { theme, changeMode } = useTheme();
    return (
        <ThemeContext.Provider value={{ theme, changeMode }}>
            {children}
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;