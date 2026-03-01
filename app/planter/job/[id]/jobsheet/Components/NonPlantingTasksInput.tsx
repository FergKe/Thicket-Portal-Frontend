"use client"

import { CreateJobSheetData } from "@/app/Schemas/schemas"
import { Controller, UseFormReturn, FieldArrayWithId, UseFieldArrayAppend, UseFieldArrayRemove } from "react-hook-form"
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Trash2, Plus, Clock } from "lucide-react"
import { Task } from "@/app/Types/types"

interface NonPlantingTasksInputProps {
    form: UseFormReturn<CreateJobSheetData>;
    fields: FieldArrayWithId<CreateJobSheetData, "nonPlantingTask", "id">[];
    append: UseFieldArrayAppend<CreateJobSheetData, "nonPlantingTask">;
    remove: UseFieldArrayRemove;
    availableTasks: Task[];
}

const timeOptions = Array.from({ length: 96 }, (_, i) => {
    const hours = Math.floor(i / 4);
    const minutes = (i % 4) * 15;
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    return { label: timeString, value: timeString };
});

export default function NonPlantingTasksInput({
    form,
    fields,
    append,
    remove,
    availableTasks,
}: NonPlantingTasksInputProps) {
    const taskItems = availableTasks.map((task) => ({
        label: task.taskName,
        value: task._id,
    }));

    return (
        <div className="space-y-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
                Non-Planting Tasks
            </h2>
            
            <div className="space-y-4">
                {fields.map((item, index) => (
                    <Card key={item.id} className="relative overflow-hidden border-l-4 border-l-primary">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute top-2 right-2 h-8 w-8"
                            onClick={() => remove(index)}
                        >
                            <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                        <CardContent className="pt-6 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label>Task</Label>
                                    <Controller
                                        name={`nonPlantingTask.${index}.taskName`}
                                        control={form.control}
                                        render={({ field }) => (
                                            <Combobox
                                                items={taskItems}
                                                value={field.value}
                                                onValueChange={(val) => {
                                                    field.onChange(val);
                                                    const task = availableTasks.find(t => t.taskName === val);
                                                    if (task) {
                                                        form.setValue(`nonPlantingTask.${index}.taskId`, task._id);
                                                    }
                                                }}
                                            >
                                                <ComboboxInput placeholder="Select Task" />
                                                <ComboboxContent>
                                                    <ComboboxEmpty>No Tasks Found</ComboboxEmpty>
                                                    <ComboboxList>
                                                        {(item) => (
                                                            <ComboboxItem key={item.value} value={item.label}>
                                                                {item.label}
                                                            </ComboboxItem>
                                                        )}
                                                    </ComboboxList>
                                                </ComboboxContent>
                                            </Combobox>
                                        )}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Start Time</Label>
                                    <Controller
                                        name={`nonPlantingTask.${index}.timeStart`}
                                        control={form.control}
                                        render={({ field }) => (
                                            <Combobox
                                                items={timeOptions}
                                                value={field.value}
                                                onValueChange={field.onChange}
                                            >
                                                <ComboboxInput placeholder="HH:mm" />
                                                <ComboboxContent>
                                                    <ComboboxList>
                                                        {(item) => (
                                                            <ComboboxItem key={item.value} value={item.value}>
                                                                {item.label}
                                                            </ComboboxItem>
                                                        )}
                                                    </ComboboxList>
                                                </ComboboxContent>
                                            </Combobox>
                                        )}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>End Time</Label>
                                    <Controller
                                        name={`nonPlantingTask.${index}.timeEnd`}
                                        control={form.control}
                                        render={({ field }) => (
                                            <Combobox
                                                items={timeOptions}
                                                value={field.value}
                                                onValueChange={field.onChange}
                                            >
                                                <ComboboxInput placeholder="HH:mm" />
                                                <ComboboxContent>
                                                    <ComboboxList>
                                                        {(item) => (
                                                            <ComboboxItem key={item.value} value={item.value}>
                                                                {item.label}
                                                            </ComboboxItem>
                                                        )}
                                                    </ComboboxList>
                                                </ComboboxContent>
                                            </Combobox>
                                        )}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Description</Label>
                                <Controller
                                    name={`nonPlantingTask.${index}.taskDescription`}
                                    control={form.control}
                                    render={({ field }) => (
                                        <Textarea 
                                            {...field}
                                            placeholder="What was the task?"
                                            className="min-h-[80px]"
                                        />
                                    )}
                                />
                            </div>
                            </CardContent>
                            </Card>
                            ))}
                            </div>

                            <div className="flex justify-center">
                            <Button
                            type="button"
                            variant="outline"
                            className="w-full max-w-xs"
                            onClick={() => append({
                            taskId: "",
                            taskName: "",
                            taskDescription: "",
                            timeStart: "08:00",
                            timeEnd: "17:00"
                            })}
                            >
                    <Plus className="mr-2 h-4 w-4" /> Add Non-Planting Task
                </Button>
            </div>
        </div>
    )
}
