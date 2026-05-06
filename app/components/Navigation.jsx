import Link from 'next/link'
import React from 'react'

const Navigation = () => {
  return (
    <header className='flex justify-between px-10 py-3 bg-red-300'>
      <div className="logo">Logo</div>
      <div className="menu">
        <ul className='flex gap-3'>
            <li>
                <Link href="/">Home</Link>
            </li>
            <li>
                <Link href="/about">About</Link>
            </li>
            <li>
                <Link href="/services">Services</Link>
            </li>
            <li>
                <Link href="/contact">Contact</Link>
            </li>
        </ul>
      </div>
      <div className="cta">
        <button>Login</button>
      </div>
    </header>
  )
}

export default Navigation
