export interface Customer {
  accountNumber: string;
  fullName: string;
  customerId: string;
  branch: string;
  accountType: string;
  relationshipManager: string;
  lastLogin: string;
  status: 'Active' | 'Inactive';
}

export interface Customer360State {
  loading: boolean;
  error: string | null;
  selectedCustomer: Customer | null;
  activeTab: number;
  searchHistory: string[];
}
