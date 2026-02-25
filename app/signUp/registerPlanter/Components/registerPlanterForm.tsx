"use client"

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerPlanterSchema, type RegisterPlanterData } from "@/app/Schemas/schemas";

export default function RegisterPlanterForm () {
    const form = useForm<RegisterPlanterData>({
        resolver: zodResolver(registerPlanterSchema),
        defaultValues: {
            password: "",
            repeatPassword: "",
        },
    });

    const onSubmit = (data: RegisterPlanterData) => {
        console.log("Register planter form data:", data);
    };

    return (
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldSet>
                <FieldGroup>
                    <Controller
                        name="password"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel
                                    htmlFor="password"
                                    className="text-primary"
                                >
                                    Password
                                </FieldLabel>
                                <Input 
                                    {...field}
                                    id="password" 
                                    type="password" 
                                    placeholder="Password" 
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="repeatPassword"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel
                                    htmlFor="repeatPassword"
                                    className="text-primary"
                                >
                                    Repeat Password
                                </FieldLabel>
                                <Input 
                                    {...field}
                                    id="repeatPassword" 
                                    type="password" 
                                    placeholder="Repeat Password" 
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Button type="submit">
                        Set Password
                    </Button>
                </FieldGroup>
            </FieldSet>
        </form>
    );
};
