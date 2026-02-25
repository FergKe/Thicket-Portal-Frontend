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