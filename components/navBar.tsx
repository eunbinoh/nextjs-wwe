'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation' 
import { Menubar,MenubarMenu } from "@/components/ui/menubar"


export default function NavBar() {
  const pathname = usePathname()  // 활성 링크 표시용

  return (
    <nav>
      <Menubar className="border-none gap-4 h-20 px-10">
        <MenubarMenu>
          <Link href="/" className={`text-blue-500 hover:text-blue-600 active:text-blue-700 cursor-pointer ${pathname === '/' ? 'active' : ''}`}>
            HOME
          </Link>
        </MenubarMenu> 
        <MenubarMenu>
          <Link href="/items" className={`text-blue-500 hover:text-blue-600 active:text-blue-700 cursor-pointer ${pathname === '/items' ? 'active' : ''}`}>
            TRADE
          </Link>
        </MenubarMenu>
        <MenubarMenu>
          <Link href="/post" className={`text-blue-500 hover:text-blue-600 active:text-blue-700 cursor-pointer ${pathname === '/post' ? 'active' : ''}`}>POST</Link>
        </MenubarMenu>
        <MenubarMenu>
          <Link href="/mine" className={`text-blue-500 hover:text-blue-600 active:text-blue-700 cursor-pointer ${pathname === '/mine' ? 'active' : ''}`}>MINE</Link>
        </MenubarMenu>
      </Menubar>
    </nav>
  )
}