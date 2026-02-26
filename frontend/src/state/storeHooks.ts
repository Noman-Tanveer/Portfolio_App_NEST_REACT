import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { store } from './store';
import type { RootState, AppDispatch } from './store';

export const useStore = <T>(selector: (state: RootState) => T): T => useSelector(selector);

export const useStoreWithInitializer = <T>(
  selector: (state: RootState) => T,
  initializer: (dispatch: AppDispatch) => void,
): T => {
  useEffect(() => {
    initializer(store.dispatch);
  }, []);

  return useSelector(selector);
};
