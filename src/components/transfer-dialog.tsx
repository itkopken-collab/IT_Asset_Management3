"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { mockDevices, mockStores, transferStatuses } from '@/lib/data'

interface TransferDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (transfer: any) => void
}

export function TransferDialog({ open, onOpenChange, onSave }: TransferDialogProps) {
  const [formData, setFormData] = useState({
    deviceId: '',
    fromStoreCode: '',
    toStoreCode: '',
    notes: ''
  })

  const availableDevices = mockDevices.filter(device => device.status === 'BAIK')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const device = mockDevices.find(d => d.id === formData.deviceId)
    const fromStore = mockStores.find(s => s.code === formData.fromStoreCode)
    const toStore = mockStores.find(s => s.code === formData.toStoreCode)

    if (!device || !fromStore || !toStore) return

    onSave({
      id: Date.now().toString(),
      deviceName: device.deviceName,
      famCode: device.famCode,
      fromStore: formData.fromStoreCode,
      fromStoreName: fromStore.name,
      toStore: formData.toStoreCode,
      toStoreName: toStore.name,
      requestedBy: 'Current User',
      status: 'PENDING',
      requestDate: new Date().toISOString().split('T')[0],
      notes: formData.notes
    })

    setFormData({
      deviceId: '',
      fromStoreCode: '',
      toStoreCode: '',
      notes: ''
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Request Asset Transfer</DialogTitle>
          <DialogDescription>
            Request to transfer a device to another store
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="device">Device to Transfer</Label>
              <Select value={formData.deviceId} onValueChange={(value) => {
                const device = mockDevices.find(d => d.id === value)
                setFormData({ 
                  ...formData, 
                  deviceId: value,
                  fromStoreCode: device?.storeCode || ''
                })
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select device" />
                </SelectTrigger>
                <SelectContent>
                  {availableDevices.map((device) => (
                    <SelectItem key={device.id} value={device.id}>
                      {device.deviceName} ({device.famCode}) - {device.storeName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>From Store</Label>
              <div className="p-2 border rounded-md bg-muted">
                {mockStores.find(s => s.code === formData.fromStoreCode)?.name || 'Select a device first'}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="toStore">To Store</Label>
              <Select value={formData.toStoreCode} onValueChange={(value) => setFormData({ ...formData, toStoreCode: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select destination store" />
                </SelectTrigger>
                <SelectContent>
                  {mockStores
                    .filter(store => store.code !== formData.fromStoreCode)
                    .map((store) => (
                    <SelectItem key={store.code} value={store.code}>
                      {store.name} ({store.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Reason for transfer..."
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!formData.deviceId || !formData.toStoreCode}>
              Request Transfer
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}