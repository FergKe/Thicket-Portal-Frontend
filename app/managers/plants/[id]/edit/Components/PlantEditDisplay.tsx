import { CreatePlantData, createPlantSchema } from "@/app/Schemas/schemas";
import { Plant } from "@/app/Types/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { 
    Field,
    FieldLabel,
    FieldGroup,
    FieldError,
 } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function JobEditDisplay ({ plant }: {plant:Plant}) {
    const form = useForm<CreatePlantData>({
        resolver: zodResolver(createPlantSchema),
        defaultValues: {
            plantName: plant.plantName,
            basePrice: plant.basePrice,
            unsemi: plant.unsemi,
            compacted: plant.compacted,
            organicMulch: plant.organicMulch,
            jute: plant.jute
        }
    });
    const onSubmit = (data: CreatePlantData) => {
        console.log(data);
    };

    return (
        <div
            className="min-h-full px-6 mt-4 flex flex-col w-full"
        >
            <h1
                className="text-xl font-bold text-center mb-4"
            >
                Edit Plant
            </h1>
            <h3
                className="text-lg font-bold mb-4"
            >
                {plant.plantName}
            </h3>
            <form
                id="edit-plant-form"
                onSubmit={form.handleSubmit(onSubmit)}
            >
                <FieldGroup>
                    <Controller
                    name= "plantName"
                    control={form.control}
                    render={({field, fieldState}) =>
                        <Field data-invalid ={fieldState.invalid}>
                            <FieldLabel>
                                Plant Name
                            </FieldLabel>
                            <Input
                                {...field}
                                id="plant-name"
                                placeholder="Enter plant name"
                                type="text"
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                            </Field>
                    }
                    />
                    <Controller
                    name= "basePrice"
                    control={form.control}
                    render={({field, fieldState}) =>
                        <Field data-invalid ={fieldState.invalid}>
                            <FieldLabel>
                                Plant Base Price
                            </FieldLabel>
                            <Input
                                {...field}
                                id="base-price"
                                placeholder="Enter base price"
                                type="number"
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                            </Field>
                    }
                    />
                    <Controller
                    name= "unsemi"
                    control={form.control}
                    render={({field, fieldState}) =>
                        <Field data-invalid ={fieldState.invalid}>
                            <FieldLabel>
                                Plant Unsemi Price
                            </FieldLabel>
                            <Input
                                {...field}
                                id="unsemi"
                                placeholder="Enter unsemi price"
                                type="number"
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                            </Field>
                    }
                    />
                    <Controller
                    name= "compacted"
                    control={form.control}
                    render={({field, fieldState}) =>
                        <Field data-invalid ={fieldState.invalid}>
                            <FieldLabel>
                                Plant Compacted Price
                            </FieldLabel>
                            <Input
                                {...field}
                                id="compacted"
                                placeholder="Enter compacted price"
                                type="number"
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                            </Field>
                    }
                    />
                    <Controller
                    name= "organicMulch"
                    control={form.control}
                    render={({field, fieldState}) =>
                        <Field data-invalid ={fieldState.invalid}>
                            <FieldLabel>
                                Plant Organic Mulch Price
                            </FieldLabel>
                            <Input
                                {...field}
                                id="organic-mulch"
                                placeholder="Enter organic mulch price"
                                type="number"
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                            </Field>
                    }
                    />
                    <Controller
                    name= "jute"
                    control={form.control}
                    render={({field, fieldState}) =>
                        <Field data-invalid ={fieldState.invalid}>
                            <FieldLabel>
                                Plant Jute Price
                            </FieldLabel>
                            <Input
                                {...field}
                                id="jute"
                                placeholder="Enter jute price"
                                type="number"
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                            </Field>
                    }
                    />
                    <Button
                        type="submit"
                        form="create-plant-form"
                    >
                        Submit
                    </Button>
                
                </FieldGroup>
            </form>

        </div>
    )
}