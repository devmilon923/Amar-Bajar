export type IRole = "admin";
export interface TUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  wallet?: number | null;
  couponCode?: string | null;
  role: IRole;
  status: "new" | "active" | "suspended";
  paymentProfile?: {
    disbursement: "bank" | "mobile" | "on-hand";
    providerName: string | null;
    accountNumber: string | null;
    routingNumber: string | null;
  } | null;
}
export interface AuthContextPayloadType {
  user: TUser | null;
  handleLogout: () => Promise<void>;
  isLoading: boolean;
}
export interface TUpload {
  fileName: string;
  fileType: string;
  size: number;
  path: string;
  fileExtension: string;
}
export interface OKResponse<T> {
  status: boolean;
  message: string;
  data: T;
}
