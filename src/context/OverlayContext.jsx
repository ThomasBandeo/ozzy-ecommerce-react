import { createContext, useContext, useState } from 'react';

const OverlayContext = createContext();

export function OverlayProvider({ children }) {
  const [activeOverlay, setActiveOverlay] = useState(null);

  function openOverlay(overlay) {
    setActiveOverlay(overlay);
  }

  function closeOverlay() {
    setActiveOverlay(null);
  }

  function toggleOverlay(overlay) {
    setActiveOverlay(current => current === overlay ? null : overlay);
  }

  return (
    <OverlayContext.Provider
      value={{
        activeOverlay,
        openOverlay,
        closeOverlay,
        toggleOverlay
      }}
    >
      {children}
    </OverlayContext.Provider>
  );
}

export function useOverlay() {
  return useContext(OverlayContext);
}