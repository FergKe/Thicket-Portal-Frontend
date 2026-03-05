"use client"

import { CreateJobSheetData, createJobSheetSchema } from "@/app/Schemas/schemas"
import usePlantStore from "@/app/Stores/usePlantStore";
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useMemo } from "react";
import { useForm, useFieldArray } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import SelectPlantsInput from "./SelectPlantsInput";
import NonPlantingTasksInput from "./NonPlantingTasksInput";
import useTaskStore from "@/app/Stores/useTaskStore";
import useProfileStore from "@/app/Stores/useProfileStore";
import { useRouter } from "next/navigation";

export default function JobSheetForm ({id}: {id: string}) {
    const plantList = usePlantStore((state) => state.plantList);
    const tasks = useTaskStore((state) => state.tasks);
    const fetchTasks = useTaskStore((state) => state.fetchTasks);
    const fetchPlants = usePlantStore((state) => state.fetchPlants);
    const profile = useProfileStore((state) => state.profile);
    const router = useRouter();



    useEffect(() => {
        fetchPlants();
        fetchTasks();
    }, [fetchPlants, fetchTasks]);

    const form = useForm<CreateJobSheetData>({
        resolver: zodResolver(createJobSheetSchema),
        defaultValues: {
            plants: [],
            nonPlantingTask: [],
            notes: ""
        },
    });

    const { 
        fields: plantFields, 
        append: appendPlant, 
        remove: removePlant 
    } = useFieldArray({
        control: form.control,
        name: "plants"
    });

    const { 
        fields: taskFields, 
        append: appendTask, 
        remove: removeTask 
    } = useFieldArray({
        control: form.control,
        name: "nonPlantingTask"
    });

    const plantItems = useMemo(() => plantList.map((plant) => ({
        label: plant.plantName,
        value: plant._id,
    })), [plantList]);

    const onSubmit = async (data: CreateJobSheetData) => {
        try {
            const jobSheet = {
                ...data,
                jobId: id,
                planterId: profile?._id
            }
            console.log("Submitting Job Sheet:", jobSheet);
            const response = await fetch("http://localhost:3002/api/jobSheet/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(jobSheet)
            });
            if ( !response.ok ) {
                throw new Error("Error creating job sheet");
            }
            const result = await response.json();
            console.log(result);
            router.push(`/planter/job/${id}`);

        } catch ( error ) {
            console.log(error);
        }
        
    };

    return (
        <div className="min-h-full p-6 flex flex-col w-full max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold text-primary text-center mb-6">
                Create Job Sheet
            </h1>
            <form
                id="create-jobsheet-form"
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-12"
            >
                <section className="space-y-1">
                    <h2 className="text-lg font-semibold">Plants</h2>
                    <SelectPlantsInput 
                        form={form}
                        fields={plantFields}
                        append={appendPlant}
                        remove={removePlant}
                        plantItems={plantItems}
                    />
                </section>


                <NonPlantingTasksInput 
                    form={form}
                    fields={taskFields}
                    append={appendTask}
                    remove={removeTask}
                    availableTasks={tasks}
                />

                <section className="space-y-1">
                    <h2 className="text-lg font-semibold">Additional Notes</h2>
                    <Textarea 
                        {...form.register("notes")}
                        className="min-h-[100px]"
                        placeholder="Any additional information..."
                    />
                </section>

                <div className="flex flex-col items-center gap-4 pt-8">
                    <Button type="submit" className="w-full max-w-md h-12 text-lg">
                        Submit Job Sheet
                    </Button>
                </div>
            </form>
        </div>
    )
}
