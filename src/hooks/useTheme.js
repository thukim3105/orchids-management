import { useState } from "react";

function useTheme() {
  const [theme, setTheme] = useState("purple");

  const changeMode = () => {
    theme === "light" ? setTheme("purple") : setTheme("light");
  };

  return { theme, changeMode };
}
export default useTheme;
