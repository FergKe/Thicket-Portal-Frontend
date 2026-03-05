import { create } from "zustand";
import { TaskStore } from "../Types/types";


const useTaskStore = create<TaskStore>((set) => ({
    tasks: [],
    setTasks: (tasks) => set({ tasks }),
    fetchTasks: async () => {
        const response = await fetch("http://localhost:3002/api/nonPlantingTask", {
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include"
        })
        const data = await response.json()
        set({ tasks: data.tasks })
    }
}));

export default useTaskStore;