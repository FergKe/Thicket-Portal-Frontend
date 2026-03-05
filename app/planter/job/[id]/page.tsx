"use client"

import { useProjectParams } from "@/app/hooks/useProjectParams";
import Navbar from "../../Components/Navbar";
import JobDisplay from "./Components/JobDisplay";
import useJobsStore from "@/app/Stores/useJobsStore";
import { useEffect } from "react";
import useProfileStore from "@/app/Stores/useProfileStore";
import JobSheetDisplay from "./Components/JobSheetDisplay";
import TotalJobSheetDisplay from "./Components/TotalJobSheetDisplay";

export default function PlanterJobsPage () {
    const id = useProjectParams()
    const job = useJobsStore((state) => state.job);
    const fetchJob = useJobsStore((state) => state.fetchJob)
    const profile = useProfileStore((state) => state.profile);

    useEffect(() => {
        fetchJob(id)
    }, [])
    

    return (
        <main
            className="flex flex-col w-full min-h-full bg-background"
        >
            <Navbar />
            <JobDisplay job={job} />
            {profile?.role === "teamLead" && (
                <TotalJobSheetDisplay job={job} jobSheets={job.jobSheets} crew={job.crew} />
            )}
            {profile?.role === "teamLead" && (
                <JobSheetDisplay jobSheets={job.jobSheets} crew={job.crew} />
            )}
        </main>
    );
};
