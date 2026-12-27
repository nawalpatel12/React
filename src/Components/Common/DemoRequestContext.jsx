import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import DemoRequestModal from "../../About_Us/ContactUs/DemoRequestModal";

const DemoRequestContext = createContext(null);

export function DemoRequestProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const openDemoRequest = useCallback(() => setIsOpen(true), []);
  const closeDemoRequest = useCallback(() => setIsOpen(false), []);
  const value = useMemo(
    () => ({ openDemoRequest }),
    [openDemoRequest],
  );

  return (
    <DemoRequestContext.Provider value={value}>
      {children}
      <DemoRequestModal isOpen={isOpen} onClose={closeDemoRequest} />
    </DemoRequestContext.Provider>
  );
}

export function useDemoRequest() {
  const context = useContext(DemoRequestContext);
  if (!context) {
    throw new Error("useDemoRequest must be used within DemoRequestProvider");
  }
  return context;
}
