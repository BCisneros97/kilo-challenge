"use client";

import { createContext, useContext, useState } from "react";

type AppContextType = {
  selectedZone?: number;
  setSelectedZone: (zone?: number) => void;
  isFetchingAwards: boolean;
  setIsFetchingAwards: (value: boolean) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [selectedZone, setSelectedZone] = useState<number | undefined>(
    undefined
  );
  const [isFetchingAwards, setIsFetchingAwards] = useState(false);

  return (
    <AppContext.Provider
      value={{
        selectedZone,
        setSelectedZone,
        isFetchingAwards,
        setIsFetchingAwards,
      }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within a AppProvider");
  }
  return context;
}
