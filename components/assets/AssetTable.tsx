"use client"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"
import Link from "next/link"
import { ASSET_STATUSES } from "@/lib/validations/asset"

interface Asset {
    id: string
    code: string
    name: string
    type: { name: string }
    serialNumber: string | null
    status: string
    price: number | null
}

interface AssetTableProps {
    data: Asset[]
}

const getStatusColor = (status: string) => {
    switch (status) {
        case "AVAILABLE":
            return "bg-emerald-500 hover:bg-emerald-600"
        case "IN_USE":
            return "bg-blue-500 hover:bg-blue-600"
        case "MAINTENANCE":
            return "bg-amber-500 hover:bg-amber-600"
        case "RETIRED":
            return "bg-red-500 hover:bg-red-600"
        default:
            return "bg-gray-500"
    }
}

export function AssetTable({ data }: AssetTableProps) {
    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Code</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Serial No.</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                                No assets found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        data.map((asset) => (
                            <TableRow key={asset.id}>
                                <TableCell className="font-medium">{asset.code}</TableCell>
                                <TableCell>{asset.name}</TableCell>
                                <TableCell>{asset.type.name}</TableCell>
                                <TableCell>{asset.serialNumber || "-"}</TableCell>
                                <TableCell>
                                    <Badge className={`${getStatusColor(asset.status)} text-white border-0`}>
                                        {asset.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Link href={`/assets/${asset.id}`}>
                                        <Button variant="ghost" size="icon">
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </div>
    )
}
