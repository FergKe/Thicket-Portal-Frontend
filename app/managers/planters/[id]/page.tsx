"use client"

import usePlanterStore from "@/app/Stores/usePlanterStore";
import Navbar from "../../Components/Navbar";
import PlanterDisplay from "./Components/PlanterDisplay";
import { useProjectParams } from "@/app/hooks/useProjectParams";


export default function PlanterPage () {
    const id = useProjectParams()
    const planter = usePlanterStore((state) => state.plantersList.find((planter) => planter._id === id));

    if (!planter) {
        return <div>No plant found</div>
    }

    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <PlanterDisplay planter={planter} />
        </main>
    )
}