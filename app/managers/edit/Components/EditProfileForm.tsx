"use client"

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { editProfileSchema, type EditProfileData } from "@/app/Schemas/schemas";
import useProfileStore from "@/app/Stores/useProfileStore";
import { Profile } from "@/app/Types/types";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";

export default function EditProfileForm() {
    const profile = useProfileStore((state) => state.profile);
    const setProfile = useProfileStore((state) => state.setProfile);
    const router = useRouter()


    const form = useForm<EditProfileData>({
        resolver: zodResolver(editProfileSchema),
        defaultValues: {
            username: profile?.username || "",
            phoneNumber: profile?.phoneNumber || "",
        },
    });

    useEffect(() => {
        if (profile) {
            form.reset({
                username: profile.username,
                phoneNumber: profile.phoneNumber,
            });
        }
    }, [profile, form]);

    const onSubmit = async (data: EditProfileData) => {
        console.log("Edit profile form data:", data);
        try {
            const id = profile?._id;
            if (!id) {
                throw new Error("Profile ID is missing");
            }
            Object.keys(data).forEach((key) => {
                if (!data[key as keyof EditProfileData]) {
                    delete data[key as keyof EditProfileData];
                }
            });
            
            const response = await fetch(`http://localhost:3002/api/user/manager/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (response.ok) {
                setProfile(result.user as Profile);
            } else {
                throw new Error(result.message || "Failed to update profile");
            }
            
            router.push("/managers")
            
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Error updating profile.");
        }
    };

    return (
        <div
        className="p-6"
        >
            <Card className="w-full max-w-lg shadow-lg border-primary/20">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold text-center text-primary">
                        Edit Profile
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center">
                    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full max-w-md">
                        <FieldSet>
                            <FieldGroup>
                                <Controller
                                    name="username"
                                    control={form.control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="userName" className="text-primary">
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
                                            <FieldLabel htmlFor="phoneNumber" className="text-primary">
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

                                <Button type="submit" className="w-full">
                                    Save Changes
                                </Button>
                            </FieldGroup>
                        </FieldSet>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
