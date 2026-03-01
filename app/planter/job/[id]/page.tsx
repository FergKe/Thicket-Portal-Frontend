"use client"

import { useProjectParams } from "@/app/hooks/useProjectParams";
import Navbar from "../../Components/Navbar";
import JobDisplay from "./Components/JobDisplay";
import useJobsStore from "@/app/Stores/useJobsStore";
import { useEffect } from "react";

export default function PlanterJobsPage () {
    const id = useProjectParams()
    const job = useJobsStore((state) => state.job);
    const fetchJob = useJobsStore((state) => state.fetchJob)

    useEffect(() => {
        fetchJob(id)
    }, [])

    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <JobDisplay job={job} />
        </main>
    );
};
