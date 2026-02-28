import { Job } from "@/app/Types/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import Link from "next/link";


export default function JobCard ({ jobs }: { jobs: Job[] }) {

    return (
        <div
            className="px-6"
        >
            {jobs.map((job) => (
                <Card key= {job._id}
                    className="mb-6"
                >
                    
                    <CardContent>
                        <h2
                            className="text-2xl text-primary font-bold mb-2"
                        >
                            {job.jobName}
                        </h2>
                        <h3
                            className="text-lg text-primary font-bold"
                        >
                            Client
                        </h3>
                        <p
                            className="text-lg text-primary"
                        >
                            {job.client}
                        </p>
                        <h3
                            className="text-lg text-primary font-bold"
                        >
                            Location
                        </h3>
                        <p
                            className="text-lg text-primary"
                        >
                            {job.location}
                        </p>
                    </CardContent>
                    <CardFooter
                        className="gap-4 justify-end"
                    >
                        <Button
                            size={"lg"}
                            asChild
                        >
                            <Link href={`/managers/jobs/${job._id}`}>
                                View Details
                            </Link>
                        </Button>
                        <Button
                            size={"lg"}
                            asChild
                        >
                            <Link href={`/managers/jobs/${job._id}/JobSheet`}>
                                Create Job Sheet
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
                
            ))}

        </div>
    )
}