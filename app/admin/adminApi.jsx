import { instance, handelRequest } from "@/utils/API";

export const postAdminLogin = (payload) => {
  return handelRequest(instance.post, "/auth/login", payload);
};
