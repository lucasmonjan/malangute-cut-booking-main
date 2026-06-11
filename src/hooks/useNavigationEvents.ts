import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function useNavigationEvents() {
  const location = useLocation();
  useEffect(() => {
    // Exemplo: evento customizado para analytics ou logs
    window.dispatchEvent(new CustomEvent("pageview", { detail: { path: location.pathname } }));
    // Adicione outros eventos customizados aqui
  }, [location.pathname]);
}
