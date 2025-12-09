import { getAssetTypes } from "@/app/actions/asset-type-actions"
import { AssetTypeList } from "@/components/asset-types/AssetTypeList"

export const dynamic = "force-dynamic"

export default async function AssetTypesPage() {
    const assetTypes = await getAssetTypes()

    return (
        <div className="container mx-auto py-10">
            <AssetTypeList initialData={assetTypes} />
        </div>
    )
}
