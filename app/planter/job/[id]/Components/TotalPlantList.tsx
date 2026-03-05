import { CleanPlant, PlantsList } from "@/app/Types/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


export default function TotalPlantList ({plants} : {plants: CleanPlant[]}) {
    if (plants.length === 0) {
        return <p
            className="text-center mb-6 mt-3 text-primary font-semibold text-lg"
        >
            No plants planted
        </p>
    }
    
    return (
        <Table
            className="mb-4"
        >
            <TableHeader>
                <TableRow>
                    <TableHead
                        className="text-left"
                    >
                        Plant Name
                    </TableHead>
                    <TableHead
                        className="text-center"
                    >
                        Strata
                    </TableHead>
                    <TableHead
                        className="text-right"
                    >
                        Quantity
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {plants.map((plant) => (
                    // i need to work out an id for this
                    <TableRow
                        key={plant.plantId}
                    >
                            <TableCell>{plant.plantName}</TableCell>
                            <TableCell
                                className="text-center"
                            >
                                {plant.unsemi && <span>Unsemi </span>}
                                {plant.compacted && <span>Compacted </span>}
                                {plant.jute && <span>Jute </span>}
                                {plant.organicMulch&& <span>Mulch</span>}
                            </TableCell>
                            <TableCell
                                className="text-right"
                            >{plant.quantity}</TableCell>
                    </TableRow>

                ))}
       </TableBody>
       </Table>
    )
}