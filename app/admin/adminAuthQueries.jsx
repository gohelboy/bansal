import { useMutation } from "@tanstack/react-query";
import { postAdminLogin } from "./adminApi";

export const useLogin = () => {
  return useMutation({
    mutationKey: ["adminLogin"],
    mutationFn: (data) => postAdminLogin(data),
  });
};
