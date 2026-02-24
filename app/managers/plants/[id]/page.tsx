"use client"

import usePlantStore from "@/app/Stores/usePlantStore";
import Navbar from "../../Components/Navbar";
import PlantDisplay from "./Components/PlantDisplay";
import { useProjectParams } from "@/app/hooks/useProjectParams";


export default function PlantPage () {
    const id = useProjectParams()
    const plant = usePlantStore((state) => state.plantList.find((plant) => plant._id === id));

    if (!plant) {
        return <div>No plant found</div>
    }

    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <PlantDisplay plant={plant} />
        </main>
    )
}