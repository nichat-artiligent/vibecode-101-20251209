import { getAssetById } from "@/app/actions/asset-actions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"

export const dynamic = "force-dynamic"

export default async function AssetDetailPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const resolvedParams = await params
    const asset = await getAssetById(resolvedParams.id)

    if (!asset) {
        notFound()
    }

    return (
        <div className="container mx-auto py-10 space-y-6">
            <div>
                <Link href="/assets">
                    <Button variant="ghost" className="mb-4 pl-0 hover:bg-transparent hover:text-primary">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to List
                    </Button>
                </Link>
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold tracking-tight">{asset.name}</h1>
                    <Badge variant="outline" className="text-base px-4 py-1">
                        {asset.status}
                    </Badge>
                </div>
                <p className="text-muted-foreground mt-1">{asset.code}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2">
                            <span className="text-muted-foreground">Type</span>
                            <span className="font-medium">{asset.type.name}</span>
                        </div>
                        <div className="grid grid-cols-2">
                            <span className="text-muted-foreground">Serial Number</span>
                            <span className="font-medium">{asset.serialNumber || "-"}</span>
                        </div>
                        <div className="grid grid-cols-2">
                            <span className="text-muted-foreground">Price</span>
                            <span className="font-medium">
                                {asset.price ? `$${asset.price.toFixed(2)}` : "-"}
                            </span>
                        </div>
                        <div className="grid grid-cols-2">
                            <span className="text-muted-foreground">Purchase Date</span>
                            <span className="font-medium">
                                {asset.purchaseDate ? asset.purchaseDate.toLocaleDateString() : "-"}
                            </span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">Transaction history will be implemented in Epic 2.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
