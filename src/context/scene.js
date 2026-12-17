import { createContext, useContext } from 'react';
export const SceneContext = createContext(null);
export const useScene = () => useContext(SceneContext);
export const MODES = ['float', 'gravity', 'zero'];
export const MODE_LABELS = { float: 'Float', gravity: 'Gravity', zero: 'Zero-g' };
