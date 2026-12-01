import { api } from "../api/api";

const getAll = () => {
    return api.get("/orchids");
};

const getId = (id) => {
    return api.get(`/orchids/${id}`);
};

const requireAdmin = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) throw new Error("Admin access required");
    const { data: user } = await api.get(`/users/${userId}`);
    if (user.role !== "admin") throw new Error("Admin access required");
};

const updateOrchid = (id, orchid) => {
    return api.put(`/orchids/${id}`, orchid);
};

const updateOrchidAdmin = async (id, orchid) => {
    await requireAdmin();
    return api.put(`/orchids/${id}`, orchid);
};

const createOrchid = async (orchid) => {
    await requireAdmin();
    return api.post("/orchids", orchid);
};

const deleteOrchid = async (id) => {
    await requireAdmin();
    return api.delete(`/orchids/${id}`);
};

export { getAll, getId, updateOrchid, updateOrchidAdmin, createOrchid, deleteOrchid };
