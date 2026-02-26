"use client"

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerPlanterSchema, type RegisterPlanterData } from "@/app/Schemas/schemas";
import { useProjectParams } from "@/app/hooks/useProjectParams";
import { useRouter } from "next/navigation";

export default function RegisterPlanterForm () {
    const id = useProjectParams()
    const router = useRouter()
    const form = useForm<RegisterPlanterData>({
        resolver: zodResolver(registerPlanterSchema),
        defaultValues: {
            username: "",
            phoneNumber: "",
            password: "",
            repeatPassword: "",
        },
    });

    const onSubmit = async (data: RegisterPlanterData) => {
        try {
            const registerPlanter = await fetch(`http://localhost:3002/api/user/registerPlanter/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });
            const result = await registerPlanter.json();
            console.log(result);
            router.push("/planter");
        } catch ( error ) {
            console.log(error)
        }
        console.log("Register planter form data:", id, data);
    };

    return (
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldSet>
                <FieldGroup>
                    <Controller
                        name="username"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel
                                    htmlFor="username"
                                    className="text-primary"
                                >
                                    User Name
                                </FieldLabel>
                                <Input 
                                    {...field}
                                    id="username" 
                                    type="text" 
                                    placeholder="User Name" 
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="phoneNumber"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel
                                    htmlFor="phoneNumber"
                                    className="text-primary"
                                >
                                    Phone Number
                                </FieldLabel>
                                <Input 
                                    {...field}
                                    id="phoneNumber" 
                                    type="text" 
                                    placeholder="Phone Number" 
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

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
                        Register Account
                    </Button>
                </FieldGroup>
            </FieldSet>
        </form>
    );
};
