import {
    Activity,
    AlertTriangle,
    BadgeCheck,
    BarChart3,
    Bell,
    Boxes,
    CheckCircle2,
    ClipboardList,
    MapPin,
    QrCode,
    ShieldCheck,
    Upload,
    Users,
    Wallet,
} from 'lucide-react'

export type Status = 'completed' | 'pending' | 'assigned' | 'in_progress' | 'escalated' | 'accepted' | 'skipped' | 'active' | 'offline' | 'warning' | 'resolved'

export const workerTasks = [
    { id: 'BIN-1042', location: 'Ward 8, Market Road', status: 'completed' as Status, distance: '0.2 km', fill: 12, x: 24, y: 58 },
    { id: 'BIN-1187', location: 'Lake View Colony', status: 'pending' as Status, distance: '0.7 km', fill: 78, x: 48, y: 36, nearest: true },
    { id: 'BIN-1220', location: 'Metro Gate 3', status: 'pending' as Status, distance: '1.1 km', fill: 64, x: 72, y: 68 },
    { id: 'BIN-1308', location: 'Civil Lines Park', status: 'skipped' as Status, distance: '1.6 km', fill: 91, x: 34, y: 78 },
]

export const workerStats = [
    { label: 'Bins Assigned', value: '18', delta: '+3', icon: Boxes },
    { label: 'Completed', value: '13', delta: '72%', icon: CheckCircle2 },
    { label: 'Skipped', value: '2', delta: '-1', icon: AlertTriangle },
    { label: 'Compliance', value: '94%', delta: '+6%', icon: ShieldCheck },
]

export const supervisorWorkers = [
    { name: 'Aarav Singh', completion: 96, compliance: 98, status: 'active' as Status, zone: 'North' },
    { name: 'Meera Patel', completion: 88, compliance: 91, status: 'active' as Status, zone: 'Central' },
    { name: 'Kabir Rao', completion: 61, compliance: 74, status: 'warning' as Status, zone: 'West' },
    { name: 'Nisha Khan', completion: 42, compliance: 58, status: 'offline' as Status, zone: 'East' },
]

export const activityFeed = [
    { title: 'BIN-1187 scanned', meta: 'Aarav Singh · 16 sec ago', tone: 'success' },
    { title: 'Late collection detected', meta: 'Ward 12 · 2 min ago', tone: 'warning' },
    { title: 'Proof uploaded', meta: 'Meera Patel · 4 min ago', tone: 'success' },
    { title: 'Possible fake GPS activity', meta: 'Kabir Rao · 9 min ago', tone: 'danger' },
]

export const alerts = [
    { title: 'Skipped bin cluster', detail: '3 bins near Civil Lines Park', severity: 'high' },
    { title: 'Fake activity detection', detail: 'GPS proof mismatch on BIN-1308', severity: 'critical' },
    { title: 'Late collection', detail: 'Zone East route delayed by 46 min', severity: 'medium' },
]

export const completionTrend = [
    { day: 'Mon', completed: 86, skipped: 8 },
    { day: 'Tue', completed: 91, skipped: 5 },
    { day: 'Wed', completed: 78, skipped: 13 },
    { day: 'Thu', completed: 94, skipped: 4 },
    { day: 'Fri', completed: 88, skipped: 7 },
    { day: 'Sat', completed: 96, skipped: 3 },
    { day: 'Sun', completed: 92, skipped: 6 },
]

export const zonePerformance = [
    { zone: 'North', score: 94 },
    { zone: 'Central', score: 89 },
    { zone: 'West', score: 76 },
    { zone: 'East', score: 68 },
]

export const adminBins = [
    { id: 'BIN-1042', zone: 'North', worker: 'Aarav Singh', status: 'completed' as Status, qr: 'UWI-1042-NR' },
    { id: 'BIN-1187', zone: 'Central', worker: 'Meera Patel', status: 'pending' as Status, qr: 'UWI-1187-CR' },
    { id: 'BIN-1308', zone: 'West', worker: 'Kabir Rao', status: 'skipped' as Status, qr: 'UWI-1308-WR' },
]

export const citizenComplaints = [
    { id: 'CMP-8841', title: 'Overflow near school gate', status: 'active' as Status, worker: 'Nisha Khan', step: 2 },
    { id: 'CMP-8832', title: 'Missed pickup on 4th cross', status: 'resolved' as Status, worker: 'Aarav Singh', step: 4 },
]

export const sidebarItems = [
    { label: 'Worker', href: '/dashboard/worker', icon: ClipboardList },
    { label: 'Supervisor', href: '/dashboard/supervisor', icon: Activity },
    { label: 'Admin', href: '/dashboard/admin', icon: BarChart3 },
    { label: 'Citizen', href: '/dashboard/citizen', icon: MapPin },
    { label: 'Profile', href: '/profile', icon: Users },
]

export const notificationItems = [
    { label: 'Live alerts', value: '7', icon: Bell },
    { label: 'QR scans', value: '142', icon: QrCode },
    { label: 'Proof uploads', value: '38', icon: Upload },
    { label: 'Bonus pool', value: '₹286', icon: Wallet },
    { label: 'Verified routes', value: '91%', icon: BadgeCheck },
]
