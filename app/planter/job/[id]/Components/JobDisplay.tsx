import { AggJob } from "@/app/Types/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function JobDisplay({ job }: { job: AggJob }) {
    const teamLeadPerson = job.crew.find((member) => member._id === job.teamLead);
    const restOfCrew = job.crew.filter((member) => member._id !== job.teamLead);

    return (
        <div className="p-6 flex flex-col items-center">
            <Card className="w-full max-w-2xl border-primary/20 shadow-lg">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold text-primary">
                        {job.jobName}
                    </CardTitle>
                    <p className="text-muted-foreground text-lg">{job.client}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <Label className="text-sm font-medium text-muted-foreground">Location</Label>
                            <p
                                className="text-lg font-semibold text-primary"
                            >
                                {job.location}
                            </p>
                        </div>
                    </div>

                    <Separator className="bg-primary/10" />

                    <div>
                        <Label className="text-sm font-medium text-muted-foreground">Description</Label>
                        <p className="mt-2 text-primary leading-relaxed">
                            {job.description}
                        </p>
                    </div>

                    <Separator className="bg-primary/10" />

                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-primary">Crew Members</h3>
                        
                        <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                            <Label className="text-xs font-bold uppercase tracking-wider text-primary">Team Lead</Label>
                            {teamLeadPerson ? (
                                <div className="mt-2 flex justify-between items-center">
                                    <span className="text-lg font-semibold text-primary">
                                        {teamLeadPerson.username || "Unknown"}
                                    </span>
                                    <span className="text-muted-foreground">
                                        {teamLeadPerson.phoneNumber || "No number provided"}
                                    </span>
                                </div>
                            ) : (
                                <p className="mt-1 text-muted-foreground">Not assigned</p>
                            )}
                        </div>

                        <div className="space-y-3">
                            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Team Members</Label>
                            {restOfCrew.length > 0 ? (
                                <div className="grid gap-3">
                                    {restOfCrew.map((member) => (
                                        <div key={member._id} className="flex justify-between items-center p-3 rounded-md bg-muted/30 border border-muted/20">
                                            <span className="font-medium text-primary">
                                                {member.username || "Unknown"}
                                            </span>
                                            <span className="text-sm text-muted-foreground">
                                                {member.phoneNumber || "No number provided"}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted-foreground text-sm italic">No other crew members assigned</p>
                            )}
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full">
                        <Link href={`/planter/job/${job._id}/jobsheet`}>
                            Create Jobsheet
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
