import React from 'react'
import { motion } from 'framer-motion'
import ProfileCard from './ProfileCard'
import EditableField from './EditableField'
import { Moon, Sun } from 'lucide-react'

type Props = {
  role: string
}

export default function ProfileLayout({ role }: Props) {
  // placeholder user data — in a real app these would come from context / api
  const user = { name: 'Priya Patel', id: '910bae02-3f7a-4b2b', email: 'priya.patel@example.com', phone: '+91 98765 43210', location: 'Sector 7' , lastLogin: '2026-05-12 18:23' }

  return (
    <motion.section initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.36 }}>
      <div className="grid items-stretch gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <ProfileCard name={user.name} role={role} id={user.id} status="Active" lastLogin={user.lastLogin} />
          <div className="mt-4 space-y-3 rounded-xl border border-gray-200 bg-white p-4 text-gray-900 shadow-md dark:border-gray-700 dark:bg-gray-900 dark:text-white">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Preferences</p>
              <div className="flex items-center gap-2">
                <button className="rounded-lg bg-gray-200 p-2 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"><Sun size={16} /></button>
                <button className="rounded-lg bg-gray-200 p-2 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"><Moon size={16} /></button>
              </div>
            </div>
            <div className="mt-3">
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded" />
                <span className="text-sm text-gray-700 dark:text-gray-300">Receive email notifications</span>
              </label>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <motion.div whileHover={{ y: -4 }} className="rounded-xl border border-gray-200 bg-white p-6 text-gray-900 shadow-md dark:border-gray-700 dark:bg-gray-900 dark:text-white">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Account</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">Edit your public and contact details</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <EditableField label="Full name" value={user.name} onSave={(v)=>console.log('save name',v)} />
              <EditableField label="Email" value={user.email} onSave={(v)=>console.log('save email',v)} type="email" />
              <EditableField label="Phone" value={user.phone} onSave={(v)=>console.log('save phone',v)} />
              <EditableField label="Location" value={user.location} onSave={(v)=>console.log('save location',v)} />
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -4 }} className="rounded-xl border border-gray-200 bg-white p-6 text-gray-900 shadow-md dark:border-gray-700 dark:bg-gray-900 dark:text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Activity Summary</h3>
              <p className="text-sm text-gray-500 dark:text-gray-300">{role} overview</p>
            </div>
            <div className="mt-4 grid items-stretch gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-center text-gray-900 shadow-md dark:border-gray-700 dark:bg-gray-800 dark:text-white">
                <p className="text-2xl font-semibold">128</p>
                <p className="text-xs text-gray-700 dark:text-gray-300">Tasks completed</p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-center text-gray-900 shadow-md dark:border-gray-700 dark:bg-gray-800 dark:text-white">
                <p className="text-2xl font-semibold">3</p>
                <p className="text-xs text-gray-700 dark:text-gray-300">Pending reviews</p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-center text-gray-900 shadow-md dark:border-gray-700 dark:bg-gray-800 dark:text-white">
                <p className="text-2xl font-semibold">12</p>
                <p className="text-xs text-gray-700 dark:text-gray-300">Notifications</p>
              </div>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -4 }} className="rounded-xl border border-gray-200 bg-white p-6 text-gray-900 shadow-md dark:border-gray-700 dark:bg-gray-900 dark:text-white">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Security</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                <p className="font-semibold">Two-factor authentication</p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">Enabled on this account</p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                <p className="font-semibold">Last password change</p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-300">2026-02-11</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
