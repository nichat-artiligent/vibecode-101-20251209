import { z } from "zod"

export const ASSET_STATUSES = ["AVAILABLE", "IN_USE", "MAINTENANCE", "RETIRED"] as const
export type AssetStatusType = (typeof ASSET_STATUSES)[number]

// Helper object for UI/Display if needed, though raw strings work fine with the changes
export const AssetStatus = {
    AVAILABLE: "AVAILABLE",
    IN_USE: "IN_USE",
    MAINTENANCE: "MAINTENANCE",
    RETIRED: "RETIRED",
} as const

export const assetSchema = z.object({
    code: z.string().min(1, "Code is required"),
    name: z.string().min(1, "Name is required"),
    typeId: z.string().min(1, "Asset Type is required"),
    serialNumber: z.string().optional(),
    status: z.enum(ASSET_STATUSES),
    purchaseDate: z.date().optional().nullable(),
    price: z.coerce.number().optional().nullable(),
})

export type AssetFormValues = z.infer<typeof assetSchema>
