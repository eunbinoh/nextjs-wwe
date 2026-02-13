'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import '../app/globals.css'

export default function NavBar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home', label: 'HOME', href: '/' },
    { id: 'trade', label: 'TRADE', href: '/items' },
    { id: 'post', label: 'POST', href: '/post' },
    { id: 'mine', label: 'MINE', href: '/mine' },
  ]

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div 
          className="logo" 
          onClick={() => router.push('/')}
          style={{ cursor: 'pointer' }}
        >
          <span className="logo-icon">💧</span>
          <span className="logo-text">Water Water ex</span>
        </div>
        
        <nav>
          <ul className="nav-menu">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className={`menu-text ${pathname === item.href ? 'active' : ''}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        <button 
          className="login-button"
          onClick={() => router.push('/items')}
        >
          LOGIN
        </button>
      </div>
    </header>
  )
}