import React from 'react'
import { Bell, ChevronDown, User } from 'lucide-react'

export default function TopNavbar() {
  return (
    <div className="flex items-center justify-end gap-4 px-4 py-3"> 
      <button className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/6"> 
        <Bell />
        <span className="absolute -top-1 -right-1 inline-flex h-3 w-3 items-center justify-center rounded-full bg-rose-500 text-white text-[10px]">3</span>
      </button>
      <div className="flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 shadow-sm dark:bg-white/6">
        <div className="h-8 w-8 rounded-full bg-slate-200 text-slate-700 grid place-items-center dark:bg-white/8">P</div>
        <div className="hidden flex-col text-sm leading-none md:flex">
          <span className="font-semibold text-slate-900 dark:text-white">Priya Patel</span>
          <span className="text-xs text-slate-500 dark:text-slate-400">Supervisor</span>
        </div>
        <ChevronDown />
      </div>
    </div>
  )
}
