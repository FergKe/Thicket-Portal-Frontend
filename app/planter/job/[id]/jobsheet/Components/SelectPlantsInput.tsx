"use client"

import { CreateJobSheetData } from "@/app/Schemas/schemas"
import { Controller, UseFormReturn, FieldArrayWithId, UseFieldArrayAppend, UseFieldArrayRemove } from "react-hook-form"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox"
import { Trash2, Plus } from "lucide-react"

interface SelectPlantsInputProps {
    form: UseFormReturn<CreateJobSheetData>;
    fields: FieldArrayWithId<CreateJobSheetData, "plants", "id">[];
    append: UseFieldArrayAppend<CreateJobSheetData, "plants">;
    remove: UseFieldArrayRemove;
    plantItems: { label: string; value: string }[];
}

export default function SelectPlantsInput({
    form,
    fields,
    append,
    remove,
    plantItems,
}: SelectPlantsInputProps) {
    return (
        <div className="space-y-4">
            <div className="rounded-md border bg-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="min-w-[200px]">Plant Name</TableHead>
                            <TableHead className="min-w-[400px]">Options</TableHead>
                            <TableHead className="min-w-[120px]">Quantity</TableHead>
                            <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {fields.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                                    No plants added yet. Click "Add Plant Entry" to start.
                                </TableCell>
                            </TableRow>
                        ) : (
                            fields.map((item, index) => (
                                <TableRow key={item.id}>
                                    <TableCell>
                                        <Controller
                                            name={`plants.${index}.plantName`}
                                            control={form.control}
                                            render={({ field }) => (
                                                <Combobox
                                                    items={plantItems}
                                                    value={field.value}
                                                    onValueChange={(val) => {
                                                        field.onChange(val);
                                                        const plant = plantItems.find(p => p.label === val);
                                                        if (plant) {
                                                            form.setValue(`plants.${index}.plantId`, plant.value);
                                                        }
                                                    }}
                                                >
                                                    <ComboboxInput placeholder="Select Plant" />
                                                    <ComboboxContent>
                                                        <ComboboxEmpty>No Plants Found</ComboboxEmpty>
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
                                    </TableCell>
                                    <TableCell>
                                        <Controller
                                            name={`plants.${index}`}
                                            control={form.control}
                                            render={({ field }) => (
                                                <RadioGroup
                                                    className="flex flex-wrap items-center gap-4"
                                                    value={
                                                        field.value.compacted ? "compacted" :
                                                        field.value.jute ? "jute" :
                                                        field.value.organicMulch ? "organicMulch" :
                                                        undefined
                                                    }
                                                    onValueChange={(val) => {
                                                        const isCompacted = val === "compacted";
                                                        form.setValue(`plants.${index}.compacted`, isCompacted);
                                                        form.setValue(`plants.${index}.unsemi`, !isCompacted);
                                                        form.setValue(`plants.${index}.jute`, val === "jute");
                                                        form.setValue(`plants.${index}.organicMulch`, val === "organicMulch");
                                                    }}
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <RadioGroupItem value="compacted" id={`compacted-${index}`} />
                                                        <Label htmlFor={`compacted-${index}`} className="font-normal">Compacted</Label>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <RadioGroupItem value="jute" id={`jute-${index}`} />
                                                        <Label htmlFor={`jute-${index}`} className="font-normal">Jute</Label>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <RadioGroupItem value="organicMulch" id={`organicMulch-${index}`} />
                                                        <Label htmlFor={`organicMulch-${index}`} className="font-normal">Organic Mulch</Label>
                                                    </div>
                                                </RadioGroup>
                                            )}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Controller
                                            name={`plants.${index}.quantity`}
                                            control={form.control}
                                            render={({ field }) => (
                                                <Input
                                                    {...field}
                                                    type="number"
                                                    min={1}
                                                    placeholder="Qty"
                                                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                                />
                                            )}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => remove(index)}
                                        >
                                            <Trash2 className="h-4 w-4 text-destructive" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            <div className="flex flex-col items-center gap-4">
                <Button
                    type="button"
                    variant="outline"
                    className="w-full max-w-xs"
                    onClick={() => append({
                        plantName: "",
                        plantId: "",
                        unsemi: true,
                        compacted: false,
                        organicMulch: false,
                        jute: false,
                        quantity: 1
                    })}
                >
                    <Plus className="mr-2 h-4 w-4" /> Add Plant Entry
                </Button>
            </div>
        </div>
    )
}
