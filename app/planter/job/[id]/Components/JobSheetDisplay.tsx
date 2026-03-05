
import { JobSheet, Planter } from "@/app/Types/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PlantList from "./PlantList";
import TasksTable from "./TasksTable";
import { Separator } from "@/components/ui/separator";


export default function JobSheetDisplay ({jobSheets, crew}: {jobSheets: JobSheet[], crew: Planter[]}) {

    return (

        <div
            className="px-6 mb-6"
        >
            {jobSheets.map((jobSheet) => (
                <Card
                    key={jobSheet._id}
                    className="mb-6"
                >
                    <CardHeader>
                        <CardTitle
                            className="text-primary text-lg mb-2"
                        >
                            {jobSheet.planterId}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <h4
                            className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
                        >
                            PLANTS
                        </h4>
                        {jobSheet.plants ? <PlantList plant={jobSheet.plants} /> : <p>No plants planted</p>}
                        <Separator 
                            className="mb-6"
                        />
                        <h4
                            className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
                        >
                            NON-PLANTING TASKS
                        </h4>
                        {jobSheet.nonPlantingTask ? <TasksTable tasks={jobSheet.nonPlantingTask} /> : <p>No tasks completed</p>}
                        <Separator 
                            className="mb-6"
                        />
                        <h4
                            className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4"
                        >
                            ADDITIONAL NOTES
                        </h4>
                        <p>
                            {jobSheet.notes}
                        </p>

                    </CardContent>
                </Card>
            ))}
        </div>
    )
}