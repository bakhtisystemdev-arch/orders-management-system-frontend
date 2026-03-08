// api/stats.ts
import api from "./axios.ts";

export const getStats = async () => {
    const res = await api.get("/stats");
    return res;
};