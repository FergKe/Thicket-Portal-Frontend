import usePlantStore from "@/app/Stores/usePlantStore"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useEffect } from "react";
import TableMenu from "./TableMenu";
import NewPLantButton from "./NewPlantButton";


export default function PlantList () {
    const plantList = usePlantStore((state) => state.plantList);
    const fetchPlants = usePlantStore((state) => state.fetchPlants);

    useEffect(() => {
        fetchPlants()
    }, []);
    console.log(plantList);

    return (
        <div
            className="min-h-full px-6 mt-4 flex flex-col items-center w-full"
        >
            <h1
                className="text-2xl font-bold text-center mb-4"
            >
                Plants
            </h1>
            <NewPLantButton />
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>
                            Name
                        </TableHead>
                        <TableHead
                            className="text-right"
                        >
                            Action
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {plantList.map((plant) => (
                        <TableRow key={plant._id}>
                            <TableCell
                                className="w-[80%]"
                            >{plant.plantName}</TableCell>
                            <TableCell
                                className="text-right"
                            >
                                <TableMenu id={plant._id} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}