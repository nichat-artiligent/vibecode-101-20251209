"use client"

import { useState } from "react"
import { AssetTypeForm } from "./AssetTypeForm"
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { deleteAssetType } from "@/app/actions/asset-type-actions"
import { toast } from "sonner"
import { Pencil, Trash2, Plus } from "lucide-react"
import { useRouter } from "next/navigation"

interface AssetType {
    id: string
    name: string
    description: string | null
    _count: { assets: number }
}

interface AssetTypeListProps {
    initialData: AssetType[]
}

export function AssetTypeList({ initialData }: AssetTypeListProps) {
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [editingItem, setEditingItem] = useState<AssetType | null>(null)
    // We can use optimistic UI here, but for simplicity relying on server revalidation (router.refresh)
    // passed via actions revalidatePath.
    // Ideally, we'd receive real-time updates or use a query library.

    // Since we use revalidatePath in actions, the page will reload data.
    // But initialData prop won't update automatically in a client component unless parent passes new props.
    // Next.js Server Actions + router.refresh() handles this? standard approach is just relying on revalidatePath.

    const handleEdit = (item: AssetType) => {
        setEditingItem(item)
        setIsFormOpen(true)
    }

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete "${name}"?`)) return

        const result = await deleteAssetType(id)
        if (result.success) {
            toast.success("Deleted successfully")
        } else {
            toast.error(result.error)
        }
    }

    const handleCreate = () => {
        setEditingItem(null)
        setIsFormOpen(true)
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold tracking-tight">Asset Types</h2>
                <Button onClick={handleCreate}>
                    <Plus className="mr-2 h-4 w-4" /> Add New
                </Button>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="w-[100px]">Assets</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {initialData.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className="h-24 text-center">
                                    No asset types found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            initialData.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell>{item.description || "-"}</TableCell>
                                    <TableCell>{item._count.assets}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleEdit(item)}
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="text-red-500 hover:text-red-600"
                                                onClick={() => handleDelete(item.id, item.name)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            <AssetTypeForm
                open={isFormOpen}
                onOpenChange={setIsFormOpen}
                initialData={editingItem}
            />
        </div>
    )
}
