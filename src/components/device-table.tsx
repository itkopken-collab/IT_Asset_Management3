"use client"

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Search, Edit, Trash2, Eye } from 'lucide-react'
import { DeviceDialog } from './device-dialog'
import { mockDevices, deviceStatuses } from '@/lib/data'

export function DeviceTable() {
  const [devices, setDevices] = useState(mockDevices)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDevice, setSelectedDevice] = useState<any>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filteredDevices = devices.filter(device =>
    device.famCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    device.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    device.deviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    device.storeName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSaveDevice = (deviceData: any) => {
    if (selectedDevice) {
      // Update existing device
      setDevices(devices.map(d => d.id === deviceData.id ? deviceData : d))
    } else {
      // Add new device
      setDevices([...devices, deviceData])
    }
    setSelectedDevice(null)
  }

  const handleDeleteDevice = (deviceId: string) => {
    if (confirm('Are you sure you want to delete this device?')) {
      setDevices(devices.filter(d => d.id !== deviceId))
    }
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = deviceStatuses.find(s => s.value === status)
    return (
      <Badge className={statusConfig?.color || 'bg-gray-100 text-gray-800'}>
        {statusConfig?.label || status}
      </Badge>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Device Inventory</CardTitle>
            <CardDescription>
              Manage and track all IT devices across stores
            </CardDescription>
          </div>
          <Button onClick={() => setIsDialogOpen(true)}>
            Add Device
          </Button>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search devices..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>FAM Code</TableHead>
                <TableHead>Device Name</TableHead>
                <TableHead>Serial Number</TableHead>
                <TableHead>Store</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDevices.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">
                    <div className="text-muted-foreground">
                      {searchTerm ? 'No devices found matching your search.' : 'No devices yet. Add your first device to get started.'}
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredDevices.map((device) => (
                  <TableRow key={device.id}>
                    <TableCell className="font-medium">{device.famCode}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{device.deviceName}</div>
                        <div className="text-sm text-muted-foreground">
                          {device.brand} {device.model}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{device.serialNumber}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{device.storeName}</div>
                        <div className="text-sm text-muted-foreground">{device.storeCode}</div>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(device.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedDevice(device)
                            setIsDialogOpen(true)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteDevice(device.id)}
                          className="text-red-600 hover:text-red-700"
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
        
        {filteredDevices.length > 0 && (
          <div className="mt-4 text-sm text-muted-foreground">
            Showing {filteredDevices.length} of {devices.length} devices
          </div>
        )}
      </CardContent>

      <DeviceDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        device={selectedDevice}
        onSave={handleSaveDevice}
      />
    </Card>
  )
}