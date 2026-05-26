export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
};

export type OnboardingStackParamList = {
  OnboardingAccount: undefined;
  OnboardingInventory: undefined;
  OnboardingClients: undefined;
  OnboardingSuppliers: undefined;
};

export type RootTabParamList = {
  DashboardTab: undefined;
  ProductsTab: undefined;
  PurchasesTab: undefined;
  SalesTab: undefined;
  MoreTab: undefined;
  ClientsTab?: undefined;
  SuppliersTab?: undefined;
  KardexTab?: undefined;
};

export type ProductsStackParamList = {
  ProductsList: undefined;
  ProductForm: undefined;
};

export type PurchasesStackParamList = {
  PurchasesList: undefined;
  PurchaseForm: undefined;
};

export type SalesStackParamList = {
  SalesList: undefined;
  SaleForm: undefined;
};

export type ClientsStackParamList = {
  ClientsList: undefined;
  ClientForm: undefined;
};

export type SuppliersStackParamList = {
  SuppliersList: undefined;
  SupplierForm: undefined;
};

export type MoreStackParamList = {
  MoreMenu: undefined;
  Kardex: undefined;
  ClientsList: undefined;
  ClientForm: undefined;
  SuppliersList: undefined;
  SupplierForm: undefined;
};
