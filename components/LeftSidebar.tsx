'use client';

import React from 'react'
import Link from 'next/link'
import { sidebarLinks } from '@/constants'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils' // make sure you have this utility

const LeftSidebar = () => {
  const pathname = usePathname()

  return (
    <aside className="left_sidebar w-64 bg-gray-900 min-h-screen p-6 flex flex-col">
      {/* Logo */}
      <Link
        href="/"
        className="flex items-center gap-3 pb-10 border-b border-gray-700 mb-6"
      >
        <img src="/icons/logo.svg" alt="logo" className="w-6 h-6" />
        <h1 className="text-2xl font-extrabold text-white hidden sm:block">PodCaster</h1>
      </Link>

      {/* Sidebar links */}
      <nav className="flex flex-col gap-4 flex-1">
        {sidebarLinks.map((item, index) => {
          const { route, label, imgURL } = item
          const isActive = pathname === route || pathname.startsWith(`${route}/`)

          return (
            <Link
            href={route}
            key={index}
            className={cn(
                'flex items-center gap-3 py-3 px-3 rounded-lg transition-colors justify-start',
                isActive 
                ? 'bg-gray-800 border-r-4 border-orange-500' 
                : 'hover:bg-gray-700'
            )}
            >
            <img src={imgURL} alt={label} className="w-6 h-6 object-contain" />
            <p className="text-white text-lg hidden sm:block">{label}</p>
            </Link>

          )
        })}
      </nav>

      {/* Optional footer */}
      <div className="mt-auto pt-6 border-t border-gray-700 text-white text-sm">
        © 2025 PodCaster
      </div>
    </aside>
  )
}

export default LeftSidebar
