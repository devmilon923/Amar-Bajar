import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { clearAuthFlag, hasAuthFlag } from "./flags";
import { OKResponse, TUser } from "@/providers/types";

const backendUrl = process.env.NEXT_PUBLIC_API_URL as string;
const secureAxios = axios.create({
  baseURL: backendUrl as string,
  timeout: 5000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});
secureAxios.interceptors.response.use(
  (response) => {
    // Handle successful responses
    return response;
  },
  async (error) => {
    const hasAuth = hasAuthFlag();
    const originalRequest = error.config;
    // Handle errors
    if (
      error.response?.status === 401 &&
      hasAuth &&
      originalRequest &&
      !originalRequest._retry
    ) {
      try {
        originalRequest._retry = true;
        const result = await axios.post(
          `${backendUrl}/auth/renew-access-token`,
          {},
          {
            withCredentials: true,
          },
        );
        if (result.status === 200) {
          return secureAxios(originalRequest);
        }
      } catch (error) {
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  },
);

export const useLogin = () => {
  return useMutation({
    mutationKey: ["login"],
    mutationFn: async (data: { email: string; password: string }) => {
      const response = await secureAxios.post("/auth/login", data);
      return response.data;
    },
  });
};
export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const result = await secureAxios.patch("/auth/logout");
      return result.data;
    },
    onSuccess: (data) => {
      clearAuthFlag();
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.removeQueries({ queryKey: ["profile"] });
    },
  });
};
export const useProfile = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const result = await secureAxios.get<OKResponse<TUser>>("/user/profile");
      return result.data.data;
    },

    enabled: typeof window !== "undefined" && hasAuthFlag(),
    retry: false,
  });
};
