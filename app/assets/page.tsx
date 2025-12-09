import { getAssetTypes } from "@/app/actions/asset-type-actions"
import { getAssets } from "@/app/actions/asset-actions"
import { AssetListWrapper } from "@/components/assets/AssetListWrapper"

export const dynamic = "force-dynamic"

export default async function AssetsPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    // Await searchParams first (Next.js 15+ requirement, good practice generally)
    const resolvedSearchParams = await searchParams

    const page = Number(resolvedSearchParams.page) || 1
    const search = (resolvedSearchParams.search as string) || ""
    const status = (resolvedSearchParams.status as string) || undefined
    const typeId = (resolvedSearchParams.typeId as string) || undefined

    const [assetTypes, initialData] = await Promise.all([
        getAssetTypes(),
        getAssets({ page, pageSize: 10, search, status, typeId }),
    ])

    return (
        <div className="container mx-auto py-10">
            <AssetListWrapper assetTypes={assetTypes} initialData={initialData} />
        </div>
    )
}
