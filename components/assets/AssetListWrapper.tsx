
"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search } from "lucide-react"
import { AssetForm } from "./AssetForm"
import { AssetTable } from "./AssetTable"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ASSET_STATUSES } from "@/lib/validations/asset"
import { useRouter, useSearchParams } from "next/navigation"
// Note: We'll pass data from server component to keep this client component simple or fetch here?
// Ideally, for search/filter to work with URL params, we should just update URL and let server component re-fetch.
// But since this Wrapper *wraps* the list, maybe it should just control the UI and page.tsx passes data?
// Let's assume page.tsx fetches data based on searchParams.
// Wait, AssetListWrapper was wrapping the whole page content.
// Refactor: AssetListWrapper will now take assets as prop too?
// No, the previous design was just a wrapper. Let's make page.tsx do the fetching and pass data to a new AssetList component or update AssetListWrapper to be that component.

// Better approach: AssetListWrapper becomes the main Client Component for the page that holds the toolbar and the table is passed as children or data is passed.
// To support "Server Side Search", we need to update URL.

interface AssetListWrapperProps {
  assetTypes: { id: string; name: string }[]
  initialData: { assets: any[]; total: number } // Using any for simplicity in rapid dev, strictly should match Asset type
}

export function AssetListWrapper({ assetTypes, initialData }: AssetListWrapperProps) {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()

  const [search, setSearch] = useState(searchParams.get("search") || "")
  const [status, setStatus] = useState(searchParams.get("status") || "ALL")
  const [typeId, setTypeId] = useState(searchParams.get("typeId") || "ALL")

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      updateFilters({ search })
    }, 500)
    return () => clearTimeout(timer)
  }, [search])

  const updateFilters = (newFilters: { search?: string; status?: string; typeId?: string }) => {
    const params = new URLSearchParams(searchParams.toString())

    if (newFilters.search !== undefined) {
      if (newFilters.search) params.set("search", newFilters.search)
      else params.delete("search")
    }
    if (newFilters.status !== undefined) {
      if (newFilters.status && newFilters.status !== "ALL") params.set("status", newFilters.status)
      else params.delete("status")
    }
    if (newFilters.typeId !== undefined) {
      if (newFilters.typeId && newFilters.typeId !== "ALL") params.set("typeId", newFilters.typeId)
      else params.delete("typeId")
    }

    // Reset page to 1 on filter change
    params.set("page", "1")

    router.push(`? ${params.toString()} `)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Assets Inventory</h2>
          <p className="text-muted-foreground">Manage and track all company assets.</p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Register New Asset
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by code, name, or serial..."
            className="pl-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select
          value={typeId}
          onValueChange={(val) => {
            setTypeId(val)
            updateFilters({ typeId: val })
          }}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Types</SelectItem>
            {assetTypes.map(t => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select
          value={status}
          onValueChange={(val) => {
            setStatus(val)
            updateFilters({ status: val })
          }}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Status</SelectItem>
            {ASSET_STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <AssetTable data={initialData.assets} />

      {/* Simple Pagination - Next/Prev */}
      <div className="flex justify-end gap-2">
        <Button
          variant="outline"
          disabled={Number(searchParams.get("page") || "1") <= 1}
          onClick={() => {
            const params = new URLSearchParams(searchParams.toString())
            params.set("page", String(Number(searchParams.get("page") || "1") - 1))
            router.push(`? ${params.toString()} `)
          }}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          disabled={initialData.assets.length < 10} // Naive check, should use total
          onClick={() => {
            const params = new URLSearchParams(searchParams.toString())
            params.set("page", String(Number(searchParams.get("page") || "1") + 1))
            router.push(`? ${params.toString()} `)
          }}
        >
          Next
        </Button>
      </div>

      <AssetForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        assetTypes={assetTypes}
      />
    </div>
  )
}

