import { create } from "zustand";
import { type PlantStore } from "../Types/types";

const usePlantStore = create<PlantStore>((set) => ({
    plant: {
        _id: '',
        plantName: '',
        basePrice: 0,
        unsemi: 0,
        compacted: 0,
        organicMulch: 0,
        jute: 0,
    },
    plantList: [],
    setPlantList: (plantList) => set({ plantList }),
    fetchPlants: async () => {
        const response = await fetch("http://localhost:3002/api/plant/", {
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include"
        })
        const data = await response.json()
        set({ plantList: data.plants })
    },
    fetchPlant: async (id) => {
        const response = await fetch(`http://localhost:3002/api/plant/${id}`, {
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include"
        })
        const data = await response.json()
        set({ plant: data.plant })
    }
}));

export default usePlantStore;
