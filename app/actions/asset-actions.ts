"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { assetSchema, type AssetFormValues } from "@/lib/validations/asset"

export async function createAsset(data: AssetFormValues) {
    const result = assetSchema.safeParse(data)
    if (!result.success) {
        return { success: false, error: "Invalid data", fields: result.error.flatten().fieldErrors }
    }

    try {
        // Check uniqueness
        const existing = await prisma.asset.findUnique({
            where: { code: data.code },
        })

        if (existing) {
            return { success: false, error: "Asset Code already exists" }
        }

        await prisma.asset.create({
            data: {
                ...result.data,
                status: result.data.status, // Ensure it's passed as string
            },
        })

        revalidatePath("/assets")
        return { success: true }
    } catch (error) {
        console.error("Failed to create asset:", error)
        return { success: false, error: "Failed to create asset" }
    }
}
// ... imports

export async function getAssets({
    page = 1,
    pageSize = 10,
    search = "",
    status,
    typeId,
}: {
    page?: number
    pageSize?: number
    search?: string
    status?: string
    typeId?: string
} = {}) {
    const skip = (page - 1) * pageSize

    const where: any = {
        AND: [],
    }

    if (search) {
        where.AND.push({
            OR: [
                { name: { contains: search, mode: "insensitive" } },
                { code: { contains: search, mode: "insensitive" } },
                { serialNumber: { contains: search, mode: "insensitive" } },
            ],
        })
    }

    if (status && status !== "ALL") {
        where.AND.push({ status })
    }

    if (typeId && typeId !== "ALL") {
        where.AND.push({ typeId })
    }

    const [assets, total] = await Promise.all([
        prisma.asset.findMany({
            where,
            include: { type: true },
            skip,
            take: pageSize,
            orderBy: { createdAt: "desc" },
        }),
        prisma.asset.count({ where }),
    ])

    return { assets, total }
}

export async function getAssetById(id: string) {
    return await prisma.asset.findUnique({
        where: { id },
        include: { type: true },
    })
}
