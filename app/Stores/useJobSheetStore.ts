import { create } from "zustand";
import { JobSheetStore } from "../Types/types";


const useJobSheetStore = create<JobSheetStore>((set) => ({
    jobSheet: null,
    jobSheets: null,
    setJobSheet: (jobSheet) => set({ jobSheet }),
    fetchJobSheets: async () => {
        try {
            const response = await fetch(`http://localhost:3002/api/jobSheet/`, {
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include"
            });
            const data = await response.json();
            set({ jobSheets: data.jobSheets });
        } catch ( error ) {
            console.log(error)
        }
    }
}))

export default useJobSheetStore;
