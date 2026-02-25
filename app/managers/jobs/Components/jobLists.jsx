"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import InProgressList from "./InProgessList"
import CompletedList from "./CompletedList";
import { useEffect } from "react";
import useJobsStore from "@/app/Stores/useJobsStore";
import NewJobButton from "./NewJobButton";

export default function JobList () {
    const jobs = useJobsStore((state) => state.jobs);
    const fetchJobs = useJobsStore((state) => state.fetchJobs);

    useEffect(() => {
        fetchJobs()
    }, []);

    const inProgesssJobs = jobs.filter((job) => job.status === "in_progress");
    const completedJobs = jobs.filter((job) => job.status === "completed");
    console.log(jobs);

    return (
        <div
            className="min-h-full px-6 mt-4 flex flex-col items-center w-full"
        >
            <h1
                className="text-2xl font-bold text-center mb-4"
            >
                Jobs
            </h1>
            <Tabs
                defaultValue="inProgress"
                className="w-full"
            >
                <TabsList
                    className="mx-auto mb-0"
                >
                    <TabsTrigger value="inProgress">In Progress</TabsTrigger>
                    <TabsTrigger value="completed">Completed</TabsTrigger>
                </TabsList>
                <NewJobButton 
                    className="mb-4, self-end"
                />
                <TabsContent
                    value="inProgress"
                >
                    <InProgressList jobs={inProgesssJobs} />
                </TabsContent>
                <TabsContent
                    value="completed"
                >
                    <CompletedList jobs={completedJobs} />
                </TabsContent>
            </Tabs>
        </div>
    );
};