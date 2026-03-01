import { z } from "zod";

export const createPlantSchema = z.object({
    plantName: z.string().min(2).max(30).regex(/^[a-zA-Z0-9_ ]+$/),
    basePrice: z.coerce.number().min(0).max(100),
    unsemi: z.coerce.number().min(0).max(100),
    compacted: z.coerce.number().min(0).max(100),
    organicMulch: z.coerce.number().min(0).max(100),
    jute: z.coerce.number().min(0).max(100),
});

export type CreatePlantData = z.infer<typeof createPlantSchema>;

export const createJobSchema = z.object({
    jobName: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_ ]+$/),
    client: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_ ]+$/),
    location: z.string().min(3).max(50).regex(/^[a-zA-Z0-9_ ]+$/),
    description: z.string().min(3).max(300).regex(/^[a-zA-Z0-9_ ]+$/),
    crew: z.array(z.string()),
    teamLead: z.string(),
});

export type CreateJobData = z.infer<typeof createJobSchema>;


export const loginSchema = z.object({
    password: z.string().min(8).max(30).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/),
    email: z.string().email(),
});

export type LoginData = z.infer<typeof loginSchema>;


export const signUpSchema = z.object({
    username: z.string().min(3).max(30),
    email: z.string().email(),
    password: z.string().min(8).max(30).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain at least one uppercase letter, one lowercase letter, and one number"),
    repeatPassword: z.string().min(8).max(30),
}).refine((data) => data.password === data.repeatPassword, {
    message: "Passwords do not match",
    path: ["repeatPassword"],
});

export type SignUpData = z.infer<typeof signUpSchema>;


export const registerPlanterSchema = z.object({
    username: z.string().min(3).max(30),
    phoneNumber: z.string().min(8).max(15),
    password: z.string().min(8).max(30).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain at least one uppercase letter, one lowercase letter, and one number"),
    repeatPassword: z.string().min(8).max(30),
}).refine((data) => data.password === data.repeatPassword, {
    message: "Passwords do not match",
    path: ["repeatPassword"],
});

export type RegisterPlanterData = z.infer<typeof registerPlanterSchema>;


export const newPlanterRequestSchema = z.object({
    email: z.string().email(),
});

export type NewPlanterRequestData = z.infer<typeof newPlanterRequestSchema>;


export const editProfileSchema = z.object({
    username: z.string().min(3).max(30).optional().or(z.literal("")),
    phoneNumber: z.string().min(10).max(15).optional().or(z.literal("")),
}).refine((data) => data.username || data.phoneNumber, {
    message: "You must change at least one field",
    path: ["username"],
});

export type EditProfileData = z.infer<typeof editProfileSchema>;

export const createJobSheetSchema = z.object({
    plants: z.array(z.object({
        plantName: z.string(),
        plantId: z.string(),
        unsemi: z.boolean(),
        compacted: z.boolean(),
        organicMulch: z.boolean(),
        jute: z.boolean(),
        quantity: z.coerce.number().min(1),
    })).optional(),
    nonPlantingTask: z.array(z.object({
        taskName: z.string(),
        taskId: z.string(),
        taskDescription: z.string(),
        timeStart: z.string(),
        timeEnd: z.string(),
    })).optional(),
    notes: z.string()
});

export type CreateJobSheetData = z.infer<typeof createJobSheetSchema>;