"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { createAssetType, updateAssetType } from "@/app/actions/asset-type-actions"
import { assetTypeSchema, type AssetTypeFormValues } from "@/lib/validations/asset-type"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { toast } from "sonner"
import { useState } from "react"

interface AssetTypeFormProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    initialData?: { id: string; name: string; description: string | null } | null
}

export function AssetTypeForm({ open, onOpenChange, initialData }: AssetTypeFormProps) {
    const [isPending, setIsPending] = useState(false)

    const form = useForm<AssetTypeFormValues>({
        resolver: zodResolver(assetTypeSchema),
        defaultValues: {
            name: initialData?.name || "",
            description: initialData?.description || "",
        },
    })

    // Reset form when initialData changes or dialog opens
    // In a real app, useEffect is better for this, but simplistic approach here
    // Actually, key={initialData?.id} in parent is better.

    async function onSubmit(data: AssetTypeFormValues) {
        setIsPending(true)
        try {
            let result
            if (initialData) {
                result = await updateAssetType(initialData.id, data)
            } else {
                result = await createAssetType(data)
            }

            if (result.success) {
                toast.success(initialData ? "Updated successfully" : "Created successfully")
                onOpenChange(false)
                form.reset()
            } else {
                toast.error(result.error)
            }
        } catch (error) {
            toast.error("Something went wrong")
        } finally {
            setIsPending(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{initialData ? "Edit Asset Type" : "Create Asset Type"}</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g. Laptop" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Optional description" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={isPending}>
                                {isPending ? "Saving..." : "Save"}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
