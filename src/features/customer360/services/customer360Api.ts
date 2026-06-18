import axiosClient from '../../../shared/api/axiosClient';
import type { Customer } from '../types/customer360';

export interface SearchCustomerRequest {
  accountNumber: string;
}

export interface SearchCustomerResponse {
  customer: Customer;
}

export const searchCustomer = async (
  payload: SearchCustomerRequest,
): Promise<SearchCustomerResponse> => {
  if (import.meta.env.VITE_ENABLE_MOCK_API === 'true') {
    const mockResponse = await import('./customer360Mock');
    return mockResponse.searchCustomer(payload);
  }

  const response = await axiosClient.post<SearchCustomerResponse>('/customer-360/search', payload);
  return response.data;
};
