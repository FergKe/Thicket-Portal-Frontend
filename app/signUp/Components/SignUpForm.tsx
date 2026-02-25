"use client"

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type SignUpData } from "@/app/Schemas/schemas";

export default function SignUpForm () {
    const form = useForm<SignUpData>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
            repeatPassword: "",
        },
    });

    const onSubmit = (data: SignUpData) => {
        console.log("Sign up form data:", data);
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
                                    Username
                                </FieldLabel>
                                <Input 
                                    {...field}
                                    id="username" 
                                    placeholder="Username" 
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />

                    <Controller
                        name="email"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel
                                    htmlFor="email"
                                    className="text-primary"
                                >
                                    Email
                                </FieldLabel>
                                <Input 
                                    {...field}
                                    id="email" 
                                    type="email" 
                                    placeholder="Email" 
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
                        Sign Up
                    </Button>
                    <Button type="button" onClick={() => console.log("Sign up with Google clicked")}>
                        Sign Up with Google
                    </Button>
                </FieldGroup>
            </FieldSet>
        </form>
    );
};
