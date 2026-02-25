"use client"

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type SignUpData } from "@/app/Schemas/schemas";
import { useRouter } from "next/navigation";
import useProfileStore from "@/app/Stores/useProfileStore";
import { Profile, resProfile } from "@/app/Types/types";

export default function SignUpForm () {
    const router = useRouter()
    const profile = useProfileStore((state) => state.profile);
    const setProfile = useProfileStore((state) => state.setProfile);

    const form = useForm<SignUpData>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
            repeatPassword: "",
        },
    });

    const onSubmit = async (data: SignUpData) => {
        console.log("Sign up form data:", data);
        try {
            const response = await fetch("http://localhost:3002/api/user/signup/manager", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });
            const result: resProfile = await response.json();
            
            if ( !result.ok ) {
                throw new Error(result.message)
            }

            localStorage.setItem("token", result.token as string)
            setProfile(result.user as Profile);
            console.log(profile)

            router.push("/managers");
        } catch ( error ) {
            console.log(error)
        }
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
