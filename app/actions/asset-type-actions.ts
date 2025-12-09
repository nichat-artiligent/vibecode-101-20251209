"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { assetTypeSchema, type AssetTypeFormValues } from "@/lib/validations/asset-type"

export async function getAssetTypes() {
    return await prisma.assetType.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            _count: {
                select: { assets: true },
            },
        },
    })
}

export async function createAssetType(data: AssetTypeFormValues) {
    const result = assetTypeSchema.safeParse(data)
    if (!result.success) {
        return { success: false, error: "Invalid data" }
    }

    try {
        await prisma.assetType.create({
            data: result.data,
        })
        revalidatePath("/settings/asset-types")
        return { success: true }
    } catch (error) {
        console.error("Failed to create asset type:", error)
        return { success: false, error: "Failed to create asset type (Name might be duplicate)" }
    }
}

export async function updateAssetType(id: string, data: AssetTypeFormValues) {
    const result = assetTypeSchema.safeParse(data)
    if (!result.success) {
        return { success: false, error: "Invalid data" }
    }

    try {
        await prisma.assetType.update({
            where: { id },
            data: result.data,
        })
        revalidatePath("/settings/asset-types")
        return { success: true }
    } catch (error) {
        console.error("Failed to update asset type:", error)
        return { success: false, error: "Failed to update asset type" }
    }
}

export async function deleteAssetType(id: string) {
    try {
        // Check if used
        const type = await prisma.assetType.findUnique({
            where: { id },
            include: { _count: { select: { assets: true } } },
        })

        if (!type) return { success: false, error: "Not found" }
        if (type._count.assets > 0) {
            return { success: false, error: "Cannot delete: Type is in use by assets" }
        }

        await prisma.assetType.delete({ where: { id } })
        revalidatePath("/settings/asset-types")
        return { success: true }
    } catch (error) {
        console.error("Failed to delete asset type:", error)
        return { success: false, error: "Failed to delete asset type" }
    }
}
