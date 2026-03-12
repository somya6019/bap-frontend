import httpClient from "../utils/httpClient";

export const loginUser = async (email, password) => {
  const response = await httpClient.post("/auth/login", {
    email,
    password,
  });
  return response.data;
};

export const refreshToken = async (refreshToken) => {
  const response = await httpClient.post("/auth/refresh", {
    refreshToken,
  });
  return response.data;
};


export const registerUser = async (full_name, email_id, mobile_no, pswd, role_id) => {
  const response = await httpClient.post("/asa/users/signup", {
    full_name,
    email_id,
    mobile_no,
    pswd,
    role_id
  });
  return response.data;
}