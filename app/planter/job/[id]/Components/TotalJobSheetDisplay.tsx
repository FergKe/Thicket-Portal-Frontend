import { AggJob, CleanPlant, JobSheet, NonPlantingTaskForTLJS, NonPlantingTaskList, Planter } from "@/app/Types/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TotalPlantList from "./TotalPlantList";
import { Separator } from "@/components/ui/separator";
import TotalTaskList from "./TotalTaskList";
import { Button } from "@/components/ui/button";

export default function TotalJobSheetDisplay ({job ,jobSheets, crew}:{ job: AggJob ,jobSheets: JobSheet[], crew: Planter[]}) {
    let plantId = 0 
    let IDTask = 0
    const teamLead = crew.find((member) => member.role === "teamLead")
    if (!teamLead) {
        return null
    }
    if (jobSheets.length === 0) {
        return null
    }
    const allPlants = jobSheets.flatMap((jobSheet) => jobSheet.plants || []);
    const cleanedPlants = allPlants.map(({
        _id,
        basePrice,
        ...rest
    }) => rest)
    

    const sortedPlants: CleanPlant[] = Object.values(cleanedPlants.reduce((acc, plant) => {
        const key= `${plant.plantId}${plant.plantName}-${plant.unsemi}-${plant.jute}-${plant.organicMulch}-${plant.compacted}`

        if (!acc[key]) {
            acc[key] = { ...plant, plantId };
        } else {
            acc[key].quantity += plant.quantity;
        }

        plantId += 1;
        return acc;
    }, {} as Record<string, any>))  

    const cleanedTasks = jobSheets.flatMap((jobSheet) => jobSheet.nonPlantingTask || []);
    const allTasks = cleanedTasks.map(({
        _id,
        ...rest
    }) => rest)


    const allNotes = jobSheets.flatMap((jobSheet) => jobSheet.notes || []);



    const sumbitTeamLeadJobSheet = async () => {
        try {
            console.log("here")
            const teamLeadJobSheet = {
                jobId: job._id,
                clientName: job.client,
                teamLeadId: teamLead._id,
                plants: sortedPlants,
                nonPlantingTask: allTasks,
                notes: allNotes
            }

            const response = await fetch("http://localhost:3002/api/teamleadjobsheet/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(teamLeadJobSheet)
            })
            if (!response.ok) {
                throw new Error("Error submitting job sheet")
            }
            const data = await response.json()
            console.log(data)
        } catch (error) {
            console.log(error)
        }
    }


    return (
        <div
            className="px-6 mb-6"
        >
            <Card>
                <CardHeader>
                    <CardTitle
                        className="text-primary text-lg"
                    >
                        Team Lead JobSheet
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <h4
                        className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
                    >
                        TOTAL PLANTS
                    </h4>
                    <TotalPlantList plants={sortedPlants} />
                    <Separator
                        className="mb-6"
                    />
                    <h4
                        className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
                    >
                        ALL TASKS
                    </h4>
                    <TotalTaskList tasks={allTasks} /> 

                    <Button
                        className="w-full"
                        onClick={() => sumbitTeamLeadJobSheet()}
                    >
                        Submit
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}