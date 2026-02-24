"use client"
import { type Jobs } from "@/app/Types/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import TableMenu from "./TableMenu";

export default function InProgressList ({jobs}:Jobs) {
    return(
        <Table
        >
            <TableHeader>
                <TableRow>
                    <TableHead
                        className="w-[40%]"
                    >
                        Job Name
                    </TableHead>
                    <TableHead
                        className="w-[40%]"
                    >
                        Client
                    </TableHead>
                    <TableHead
                        className="w-[20%]"
                    >
                        Actions
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {jobs.map((job) => (
                    <TableRow
                        key={job._id}
                    >
                        <TableCell>{job.jobName}</TableCell>
                        <TableCell>{job.client}</TableCell>
                        <TableCell>
                            <TableMenu id={job._id} />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>

    );
};