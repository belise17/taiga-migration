
import { useEffect } from "react";
import { useSelector } from "react-redux";

export default function useThemeEffect() {
  const theme = useSelector((state) => state.ui.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
}
