import { combineReducers } from '@reduxjs/toolkit';
import { customer360Reducer } from '../features/customer360/store/customer360Slice';

export const rootReducer = combineReducers({
  customer360: customer360Reducer,
});
