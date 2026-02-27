"use client"

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginData } from "@/app/Schemas/schemas";

import { useRouter } from "next/navigation";
import useProfileStore from "@/app/Stores/useProfileStore";
import { Profile, resProfile } from "@/app/Types/types";

export default function LoginFormManager () {
    const router = useRouter()
    const profile = useProfileStore((state) => state.profile);
    const setProfile = useProfileStore((state) => state.setProfile);

    const form = useForm<LoginData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data: LoginData) => {
        console.log("Login form data:", data);
        try {
            const response = await fetch("http://localhost:3002/api/user/login/manager", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(data),
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Login failed");
            }
            const result = await response.json();
            setProfile((result.user) as Profile);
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
                                    type="text" 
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

                    <Button type="submit" className="w-full">
                        Login Manager
                    </Button>
                    <Button 
                        type="button" 
                        variant="outline" 
                        className="w-full"
                        onClick={() => console.log("Login with Google clicked")}
                    >
                        Login with Google
                    </Button>
                </FieldGroup>
            </FieldSet>
        </form>
    );
};
