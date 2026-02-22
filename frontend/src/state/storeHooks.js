import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { store } from './store.js';

export const useStore = (selector) => useSelector(selector);

export const useStoreWithInitializer = (selector, initializer) => {
  useEffect(() => {
    initializer(store.dispatch);
  }, []);

  return useSelector(selector);
};
