"use client"

import { CreateJobData, createJobSchema } from "@/app/Schemas/schemas"
import usePlanterStore from "@/app/Stores/usePlanterStore"
import { Button } from "@/components/ui/button"
import { Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList, ComboboxValue, useComboboxAnchor } from "@/components/ui/combobox"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroupAddon, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { PlanterItem, FilterPlanter, Job } from "@/app/Types/types"
import { useRouter } from "next/navigation"


// This whole page need to made smaller and broken up into smaller components
export default function JobEditDisplay ({ job }: { job: Job } ) {
    const planters = usePlanterStore((state) => state.plantersList);
    const fetchPlanters = usePlanterStore((state) => state.fetchPlanters);
    const [planterItems, setPlanterItems] = useState<PlanterItem[]>([]);
    const Anchor = useComboboxAnchor()
    const router = useRouter();

    useEffect(() => {
        fetchPlanters();
        // This is tempory I should create an Api call that filters the users who have registered
        // so the type for getting planters is not string | undefined for now this works
       
    }, [])

    useEffect(() => {
         const filterPlanters = planters.filter((planter): planter is FilterPlanter => Boolean(planter.username));
        setPlanterItems(filterPlanters.map((planter) => ({
            label: planter.username,
            value: planter._id
        })))
    }, [planters])

    const form = useForm<CreateJobData>({
        resolver: zodResolver(createJobSchema),
        defaultValues: {
            jobName: job.jobName,
            client: job.client,
            location: job.location,
            description: job.description,
            crew: job.crew,
            teamLead: ""
        }
    });

    useEffect(() => {
        if (planterItems.length > 0) {
            const currentLead = planterItems.find(p => p.value === job.teamLead)?.label || "";
            form.reset({
                jobName: job.jobName,
                client: job.client,
                location: job.location,
                description: job.description,
                crew: job.crew,
                teamLead: currentLead
            });
        }
    }, [planterItems, job]);

    const selectedCrew = form.watch("crew");
    const teamLeadOptions = planterItems.filter((planter) => selectedCrew.includes(planter.value));

    // Need to create proper error handling
    const sortIds = (name: string, array: PlanterItem[]) => {
        try {
            const id = array.find((item) => item.label === name)?.value;

            if (!id) {
                throw new Error("ID not found");
            }
            return id;
        } catch (error) {
            console.error(error);
            return "";
        }
    };
    const onSubmit = async (data: CreateJobData) => {
        try {
            const submissionData = {
                ...data,
                teamLead: sortIds(data.teamLead, planterItems)
            };
            console.log("Updating job:", job._id, submissionData);
            const response = await fetch(`http://localhost:3002/api/job/${job._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(submissionData),
                credentials: "include"
            });
            if (!response.ok) {
                throw new Error("Error updating job");
            }
            const updatedJob = await response.json();
            console.log("Updated job:", updatedJob);
            router.push("/managers/jobs");

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div
            className="min-h-full p-6 flex flex-col w-full"
        >
            <h1
                className="text-xl font-bold text-center mb-4"
            >
                Edit Job
            </h1>
            <form
                id="edit-job-form"
                onSubmit={form.handleSubmit(onSubmit)}
            >
                <FieldGroup>
                    <Controller
                        name="jobName" 
                        control={form.control}
                        render={({field, fieldState}) => 
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>
                                    Job Name
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id="job-name"
                                    placeholder="Enter job name"
                                    type="text" 
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}

                            </Field>
                        }
                    />
                    <Controller
                        name="client" 
                        control={form.control}
                        render={({field, fieldState}) => 
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>
                                    Client
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id="client"
                                    placeholder="Enter client name"
                                    type="text" 
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}

                            </Field>
                        }
                    />
                    <Controller
                        name="location" 
                        control={form.control}
                        render={({field, fieldState}) => 
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>
                                    Location
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id="location"
                                    placeholder="Enter description of job"
                                    type="text" 
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}

                            </Field>
                        }
                    />
                    <Controller
                        name="crew" 
                        control={form.control}
                        render={({field, fieldState}) => 
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>
                                    Crew
                                </FieldLabel>
                                <Combobox
                                    items={planterItems}
                                    multiple
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <ComboboxChips ref={Anchor}>
                                        <ComboboxValue>
                                            {
                                                field.value.map((item) => (
                                                    <ComboboxChip key={item}>
                                                        {planterItems.find((planter) => planter.value === item)?.label}
                                                    </ComboboxChip>
                                                ))
                                            }
                                        </ComboboxValue>
                                        <ComboboxChipsInput placeholder="Add Crew member here"/>
                                    </ComboboxChips>
                                    <ComboboxContent>
                                        
                                        <ComboboxEmpty>No Planters Found</ComboboxEmpty>
                                        <ComboboxList>
                                            {(item) => (
                                                <ComboboxItem key={item.label} value={item.value}>
                                                    {item.label}
                                                </ComboboxItem>
                                            )}
                                        </ComboboxList>
                                    </ComboboxContent>

                                </Combobox>
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}

                            </Field>
                        }
                    />
                    <Controller
                        name="teamLead" 
                        control={form.control}
                        render={({field, fieldState}) => 
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>
                                    Team Lead
                                </FieldLabel>
                                <Combobox
                                    items={teamLeadOptions}
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <ComboboxInput placeholder="Select Team Lead"/>
                                    <ComboboxContent>
                                        <ComboboxEmpty>No Team Leads Found</ComboboxEmpty>
                                        <ComboboxList>
                                            {(item) => (
                                                <ComboboxItem key={item.value} value={item.label}>
                                                    {item.label}
                                                </ComboboxItem>
                                            )}
                                        </ComboboxList>
                                    </ComboboxContent>
                                </Combobox>
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}

                            </Field>
                        }
                    />
                    <Controller
                        name="description" 
                        control={form.control}
                        render={({field, fieldState}) => 
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>
                                    Description
                                </FieldLabel>
                                <InputGroupTextarea
                                    {...field}
                                    id="description"
                                    placeholder="Enter description of job"
                                    rows={6}
                                    className="min-h-24"
                                />
                                <InputGroupAddon align={"block-end"}>
                                    <InputGroupText className="tabular-nums">
                                        {field.value.length}/300 characters
                                    </InputGroupText>
                                </InputGroupAddon>
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}

                            </Field>
                        }
                    />
                    <Button
                        type="submit"
                        form="edit-job-form"
                    >
                        Update Job
                    </Button>
                </FieldGroup>
            </form>

        </div>
    )
}