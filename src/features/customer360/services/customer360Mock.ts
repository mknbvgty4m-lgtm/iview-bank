import type { SearchCustomerRequest, SearchCustomerResponse } from './customer360Api';

const mockCustomer = {
  accountNumber: '123456789012',
  fullName: 'Priya Sharma',
  customerId: 'CUST-001234',
  branch: 'Mumbai Corporate',
  accountType: 'Savings',
  relationshipManager: 'Amit Kumar',
  lastLogin: '2026-06-18 10:20 IST',
  status: 'Active' as const,
};

export const searchCustomer = async (
  payload: SearchCustomerRequest,
): Promise<SearchCustomerResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (!/^[0-9]{10,12}$/.test(payload.accountNumber)) {
    throw new Error('Invalid account number format. Please enter 10 to 12 digits.');
  }

  if (payload.accountNumber === '0000000000') {
    throw new Error('Customer account not found. Verify the account number and try again.');
  }

  return { customer: mockCustomer };
};
