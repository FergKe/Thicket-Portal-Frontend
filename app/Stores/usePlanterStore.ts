import { create } from "zustand";
import { type PlanterStore } from "../Types/types";

const usePlanterStore = create<PlanterStore>((set) => ({
    plantersList: [],
    setPlantersList: (plantersList) => set({ plantersList }),
    fetchPlanters: async () => {
        const response = await fetch("http://localhost:3002/api/user/planter", {
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include"
        })
        const data = await response.json()
        set({ plantersList: data.planters })
    }
}));

export default usePlanterStore;

