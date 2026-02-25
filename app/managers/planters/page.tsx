"use client"

import Navbar from "../Components/Navbar";
import PlanterList from "./Components/PlanterList";

export default function Jobs () {
    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <PlanterList />
        </main>
    )
}