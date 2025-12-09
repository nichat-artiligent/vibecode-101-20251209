import { z } from "zod"

export const assetTypeSchema = z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().optional(),
})

export type AssetTypeFormValues = z.infer<typeof assetTypeSchema>
