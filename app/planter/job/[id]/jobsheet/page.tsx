"use client"

import { useProjectParams } from "@/app/hooks/useProjectParams";
import Navbar from "../../../Components/Navbar";
import JobSheetForm from "./Components/JobSheetForm";


export default function JobsheetPage () {
    const id = useProjectParams()

    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <JobSheetForm id={id} />
        </main>
    )
}