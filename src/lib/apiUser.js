import { api } from "../api/api";

export const getUsers = async () => {
    const res = await api.get("/users");
    return res.data;
};

export const getUserByEmail = async (email) => {
    const res = await api.get("/users", {
        params: { email },
    });
    return res.data;
};

export const createUser = async (userData) => {
    const res = await api.post("/users", userData);
    return res.data;
};

export const getUserById = async (id) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};

export const updateUser = async (id, userData) => {
  const res = await api.put(`/users/${id}`, userData);
  return res.data;
};
