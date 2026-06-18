import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { searchCustomer as searchCustomerService } from '../services/customer360Api';
import type { Customer, Customer360State } from '../types/customer360';

const initialState: Customer360State = {
  loading: false,
  error: null,
  selectedCustomer: null,
  activeTab: 0,
  searchHistory: [],
};

export const searchCustomerThunk = createAsyncThunk(
  'customer360/searchCustomer',
  async (accountNumber: string, { rejectWithValue }) => {
    try {
      const result = await searchCustomerService({ accountNumber });
      return result.customer;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected error while searching customer.';
      return rejectWithValue(message);
    }
  },
);

const customer360Slice = createSlice({
  name: 'customer360',
  initialState,
  reducers: {
    clearCustomerData(state) {
      state.selectedCustomer = null;
      state.error = null;
      state.loading = false;
      state.activeTab = 0;
    },
    setActiveTab(state, action: PayloadAction<number>) {
      state.activeTab = action.payload;
    },
    addSearchHistory(state, action: PayloadAction<string>) {
      if (!state.searchHistory.includes(action.payload)) {
        state.searchHistory.unshift(action.payload);
      }
      if (state.searchHistory.length > 5) {
        state.searchHistory.pop();
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchCustomerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchCustomerThunk.fulfilled, (state, action: PayloadAction<Customer>) => {
        state.loading = false;
        state.selectedCustomer = action.payload;
        state.error = null;
      })
      .addCase(searchCustomerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Unable to complete search at this time.';
      });
  },
});

export const { clearCustomerData, setActiveTab, addSearchHistory } = customer360Slice.actions;
export const customer360Reducer = customer360Slice.reducer;
