"use client"

import usePlantStore from "@/app/Stores/usePlantStore"
import Navbar from "../../../Components/Navbar";
import { useProjectParams } from "@/app/hooks/useProjectParams";
import PlantEditDisplay from "./Components/PlantEditDisplay";


export default function JobEditPage () {
    const id = useProjectParams();
    const plant = usePlantStore((state) => state.plantList.find((plant) => plant._id === id));

    if (!plant) {
        return <div>Job not found</div>;
    }

    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <PlantEditDisplay plant={plant} />
        </main>
    )
}