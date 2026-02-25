import usePlanterStore from "@/app/Stores/usePlanterStore"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useEffect } from "react"
import TableMenu from "./TableMenu"
import NewPlanterButton from "./NewPlanterButton";


export default function PlanterList () {
    const plantersList = usePlanterStore((state) => state.plantersList);
    const fetchPlanters = usePlanterStore((state) => state.fetchPlanters);

    useEffect(() => {
        fetchPlanters()
    }, []);
    console.log(plantersList);

    return (
        <div
            className="min-h-full px-6 mt-4 flex flex-col items-center w-full"
        >
            <h1
                className="text-2xl font-bold text-center mb-4"
            >
                Planters
            </h1>
            <NewPlanterButton />
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>
                            Name
                        </TableHead>
                        <TableHead>
                            Action
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {plantersList.map((planter) => (
                        <TableRow key={planter._id}>
                            <TableCell>{planter.username}</TableCell>
                            <TableCell>
                                <TableMenu id={planter._id} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}