"use client"

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { transferStatuses } from '@/lib/data'
import { TransferDialog } from './transfer-dialog'

export function TransferTable() {
  const [transfers, setTransfers] = useState([
    {
      id: '1',
      deviceName: 'Laptop Dell Latitude',
      famCode: 'FAM3233211',
      fromStore: 'JKT.LTSHAVNU',
      fromStoreName: 'Lotte Mall Jakarta (LG)',
      toStore: 'JKT.ONESTR',
      toStoreName: 'Kenangan Signature One Satrio',
      requestedBy: 'Store Manager',
      status: 'PENDING',
      requestDate: '2024-01-20',
      notes: 'Dibutuhkan untuk backup kasir'
    },
    {
      id: '2',
      deviceName: 'Printer HP Thermal',
      famCode: 'FAM3233212',
      fromStore: 'JKT.ONESTR',
      fromStoreName: 'Kenangan Signature One Satrio',
      toStore: 'KK.JKT.RKMLKSR',
      toStoreName: 'Ruko Malaka Sari',
      requestedBy: 'Store Manager',
      status: 'APPROVED',
      requestDate: '2024-01-18',
      approveDate: '2024-01-19',
      notes: 'Printer rusak di store tujuan'
    }
  ])
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleSaveTransfer = (transferData: any) => {
    setTransfers([...transfers, transferData])
  }

  const handleStatusChange = (transferId: string, newStatus: string) => {
    setTransfers(transfers.map(t => 
      t.id === transferId 
        ? { 
            ...t, 
            status: newStatus,
            approveDate: newStatus === 'APPROVED' ? new Date().toISOString().split('T')[0] : t.approveDate
          }
        : t
    ))
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = transferStatuses.find(s => s.value === status)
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
            <CardTitle>Asset Transfers</CardTitle>
            <CardDescription>
              Manage device transfers between stores
            </CardDescription>
          </div>
          <Button onClick={() => setIsDialogOpen(true)}>
            Request Transfer
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device</TableHead>
                <TableHead>From Store</TableHead>
                <TableHead>To Store</TableHead>
                <TableHead>Request Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transfers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">
                    <div className="text-muted-foreground">
                      No transfer requests yet. Create your first transfer request.
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                transfers.map((transfer) => (
                  <TableRow key={transfer.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{transfer.deviceName}</div>
                        <div className="text-sm text-muted-foreground">{transfer.famCode}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{transfer.fromStoreName}</div>
                        <div className="text-sm text-muted-foreground">{transfer.fromStore}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{transfer.toStoreName}</div>
                        <div className="text-sm text-muted-foreground">{transfer.toStore}</div>
                      </div>
                    </TableCell>
                    <TableCell>{transfer.requestDate}</TableCell>
                    <TableCell>{getStatusBadge(transfer.status)}</TableCell>
                    <TableCell>
                      {transfer.status === 'PENDING' && (
                        <div className="flex items-center space-x-2">
                          <Select
                            value={transfer.status}
                            onValueChange={(value) => handleStatusChange(transfer.id, value)}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="APPROVED">Approve</SelectItem>
                              <SelectItem value="REJECTED">Reject</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                      {transfer.status === 'APPROVED' && (
                        <Button
                          size="sm"
                          onClick={() => handleStatusChange(transfer.id, 'COMPLETED')}
                        >
                          Mark Complete
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        
        <div className="mt-4 text-sm text-muted-foreground">
          Showing {transfers.length} transfer requests
        </div>
      </CardContent>

      <TransferDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSaveTransfer}
      />
    </Card>
  )
}