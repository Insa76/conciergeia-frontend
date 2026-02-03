import { createContext, useContext, useState } from "react";
import Toast from "./Toast";

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const show = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2000);
  };

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      {toast && <Toast {...toast} />}
    </ToastContext.Provider>
  );
}
