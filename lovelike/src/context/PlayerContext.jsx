import React, { createContext, useContext, useState } from 'react';
import * as THREE from 'three';

// Create the context with default values
const PlayerContext = createContext({
  position: new THREE.Vector3(0, 0, 0),
  setPosition: () => {},
});

// Hook to use the player context
export const usePlayer = () => useContext(PlayerContext);

// Provider component
export function PlayerProvider({ children }) {
  const [position, setPosition] = useState(new THREE.Vector3(0, 10, 0));

  return (
    <PlayerContext.Provider value={{ position, setPosition }}>
      {children}
    </PlayerContext.Provider>
  );
}