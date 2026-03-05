import { CleanTask, NonPlantingTaskForTLJS, NonPlantingTaskList } from "@/app/Types/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


export default function TotalTaskList ({tasks}:{tasks: NonPlantingTaskForTLJS[]}) {
    
    if (tasks.length === 0) {
        return (
            <p
                className="text-center mb-6 mt-3 text-primary font-semibold text-lg"
            >
                No tasks completed
            </p>
        )
    }
    
    return (
        <div>
            {tasks.map((task, index) => (
                <Table
                key={index}
                    className="mb-4"
                >
                    <TableHeader>
                        <TableRow>
                            <TableHead>
                                Task Name
                            </TableHead>
                            <TableHead>
                                Start Time
                            </TableHead>
                            <TableHead>
                                End Time
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow
                            key={task.taskId}
                        >
                            <TableCell>{task.taskName}</TableCell>
                            <TableCell>{task.timeStart}</TableCell>
                            <TableCell>{task.timeEnd}</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableHead>
                                Notes
                            </TableHead>
                            <TableCell>{task.taskDescription}</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>

            ))}
        </div>
    )
}