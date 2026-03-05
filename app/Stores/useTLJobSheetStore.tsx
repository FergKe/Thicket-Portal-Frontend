import { create } from "zustand";
import { TLJobSheetStore } from "../Types/types";


const useJobSheetStore = create<TLJobSheetStore>((set) => ({
    tLJobSheet: null,
    setTLJobSheet: (tLJobSheet) => set({ tLJobSheet }),
    fetchTLJobSheets: async (id) => {
        try {
            const response = await fetch(`http://localhost:3002/api/teamLeadJobsheet/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include"
            });
            const data = await response.json();
            set({ tLJobSheet: data.jtLJobSheet });
        } catch ( error ) {
            console.log(error)
        }
    }
}))

export default useJobSheetStore;
