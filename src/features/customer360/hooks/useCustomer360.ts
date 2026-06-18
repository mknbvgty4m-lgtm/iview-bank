import { useMemo, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/store';
import { addSearchHistory, clearCustomerData, searchCustomerThunk, setActiveTab } from '../store/customer360Slice';

export const useCustomer360 = () => {
  const dispatch = useAppDispatch();
  const state = useAppSelector((rootState) => rootState.customer360);

  const actions = useMemo(
    () => ({
      searchCustomer: (accountNumber: string) => {
        dispatch(searchCustomerThunk(accountNumber));
        dispatch(addSearchHistory(accountNumber));
      },
      clearCustomer: () => dispatch(clearCustomerData()),
      setTab: (index: number) => dispatch(setActiveTab(index)),
    }),
    [dispatch],
  );

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const expiry = sessionStorage.getItem('sessionExpiry');
      if (expiry && Date.now() > Number(expiry)) {
        dispatch(clearCustomerData());
      }
    }, 60000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [dispatch]);

  return { state, actions };
};
