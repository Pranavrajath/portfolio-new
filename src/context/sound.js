import { createContext, useContext } from 'react';
export const SoundContext = createContext({ enabled: false, toggleSound: () => {}, play: () => {} });
export const useSound = () => useContext(SoundContext);
