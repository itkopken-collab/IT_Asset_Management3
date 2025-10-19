// Mock data untuk functional demo
export const mockDevices = [
  {
    id: '1',
    famCode: 'FAM3233211',
    serialNumber: 'SN001234567',
    deviceName: 'Laptop Dell Latitude',
    model: 'Latitude 5420',
    brand: 'Dell',
    categoryName: 'Laptop',
    storeCode: 'JKT.LTSHAVNU',
    storeName: 'Lotte Mall Jakarta (LG)',
    status: 'BAIK',
    purchaseDate: '2024-01-01',
    purchasePrice: 12500000,
    warrantyUntil: '2025-01-01',
    notes: 'Laptop untuk operasional kasir'
  },
  {
    id: '2',
    famCode: 'FAM3233212',
    serialNumber: 'SN001234568',
    deviceName: 'Printer HP Thermal',
    model: 'HP Thermal Receipt',
    brand: 'HP',
    categoryName: 'Printer',
    storeCode: 'JKT.ONESTR',
    storeName: 'Kenangan Signature One Satrio',
    status: 'BAIK',
    purchaseDate: '2024-01-15',
    purchasePrice: 2500000,
    warrantyUntil: '2025-01-15',
    notes: 'Printer untuk struk pembelian'
  },
  {
    id: '3',
    famCode: 'FAM3233213',
    serialNumber: 'SN001234569',
    deviceName: 'Monitor Samsung 24"',
    model: 'S24F350',
    brand: 'Samsung',
    categoryName: 'Monitor',
    storeCode: 'KK.JKT.RKMLKSR',
    storeName: 'Ruko Malaka Sari',
    status: 'RUSAK',
    purchaseDate: '2024-01-10',
    purchasePrice: 1800000,
    warrantyUntil: '2025-01-10',
    notes: 'Monitor berkedip, perlu repair'
  },
  {
    id: '4',
    famCode: 'FAM3233214',
    serialNumber: 'SN001234570',
    deviceName: 'POS System Touch',
    model: 'POS-Touch-15',
    brand: 'TouchPoint',
    categoryName: 'POS System',
    storeCode: 'KK.JKT.RKPNDKKLPA',
    storeName: 'Ruko Pondok Kelapa',
    status: 'ON_SERVICE',
    purchaseDate: '2024-01-05',
    purchasePrice: 8500000,
    warrantyUntil: '2025-01-05',
    notes: 'Dikirim ke service center 15/01/2024'
  },
  {
    id: '5',
    famCode: 'FAM3233215',
    serialNumber: 'SN001234571',
    deviceName: 'Laptop Lenovo ThinkPad',
    model: 'ThinkPad E14',
    brand: 'Lenovo',
    categoryName: 'Laptop',
    storeCode: 'KK.BKS.RKHKMJTWN',
    storeName: 'Ruko Hankam Jatiwarna',
    status: 'BAIK',
    purchaseDate: '2024-01-20',
    purchasePrice: 11000000,
    warrantyUntil: '2025-01-20',
    notes: 'Laptop untuk management store'
  },
  {
    id: '6',
    famCode: 'FAM3233216',
    serialNumber: 'SN001234572',
    deviceName: 'Router WiFi TP-Link',
    model: 'Archer C6',
    brand: 'TP-Link',
    categoryName: 'Network',
    storeCode: 'KK.JKT.RKMTRMNJT',
    storeName: 'Ruko Matraman Jakarta Timur',
    status: 'DISPOSAL',
    purchaseDate: '2023-06-01',
    purchasePrice: 750000,
    warrantyUntil: '2024-06-01',
    notes: 'Router rusak, akan di-disposal'
  }
]

export const mockStores = [
  { code: "JKT.LTSHAVNU", name: "Lotte Mall Jakarta (LG)", address: "Lotte Mall Jakarta, LG Floor", phone: "021-1234567", deviceCount: 45 },
  { code: "JKT.ONESTR", name: "Kenangan Signature One Satrio", address: "Jl. Prof. Dr. Satrio No. 1", phone: "021-2345678", deviceCount: 38 },
  { code: "KK.JKT.RKMLKSR", name: "Ruko Malaka Sari", address: "Ruko Malaka Sari Blok A No. 15", phone: "021-3456789", deviceCount: 32 },
  { code: "KK.JKT.RKPNDKKLPA", name: "Ruko Pondok Kelapa", address: "Ruko Pondok Kelapa Blok B No. 22", phone: "021-4567890", deviceCount: 28 },
  { code: "KK.BKS.RKHKMJTWN", name: "Ruko Hankam Jatiwarna", address: "Ruko Hankam Jatiwarna Blok C No. 8", phone: "021-5678901", deviceCount: 35 },
  { code: "KK.JKT.RKMTRMNJT", name: "Ruko Matraman Jakarta Timur", address: "Ruko Matraman Jakarta Timur Blok D No. 33", phone: "021-6789012", deviceCount: 41 }
]

export const mockTransfers = [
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
]

export const mockUsers = [
  {
    id: 'admin-1',
    email: 'admin@company.com',
    name: 'System Administrator',
    role: 'ADMIN',
    store: null,
    createdAt: '2024-01-01',
    lastLogin: '2024-01-20'
  },
  {
    id: 'store-1',
    email: 'store@company.com',
    name: 'Store Manager',
    role: 'STORE_USER',
    store: {
      storeCode: 'JKT.LTSHAVNU',
      storeName: 'Lotte Mall Jakarta (LG)'
    },
    createdAt: '2024-01-05',
    lastLogin: '2024-01-20'
  },
  {
    id: 'store-2',
    email: 'store2@company.com',
    name: 'Store Manager 2',
    role: 'STORE_USER',
    store: {
      storeCode: 'JKT.ONESTR',
      storeName: 'Kenangan Signature One Satrio'
    },
    createdAt: '2024-01-06',
    lastLogin: '2024-01-19'
  }
]

export const deviceCategories = [
  'Laptop',
  'Printer',
  'Monitor',
  'POS System',
  'Network',
  'Scanner',
  'UPS',
  'Keyboard',
  'Mouse',
  'Other'
]

export const deviceStatuses = [
  { value: 'BAIK', label: 'Baik', color: 'bg-green-100 text-green-800' },
  { value: 'RUSAK', label: 'Rusak', color: 'bg-red-100 text-red-800' },
  { value: 'DISPOSAL', label: 'Disposal', color: 'bg-gray-100 text-gray-800' },
  { value: 'ON_SERVICE', label: 'On Service', color: 'bg-yellow-100 text-yellow-800' }
]

export const transferStatuses = [
  { value: 'PENDING', label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'APPROVED', label: 'Approved', color: 'bg-green-100 text-green-800' },
  { value: 'REJECTED', label: 'Rejected', color: 'bg-red-100 text-red-800' },
  { value: 'COMPLETED', label: 'Completed', color: 'bg-blue-100 text-blue-800' }
]