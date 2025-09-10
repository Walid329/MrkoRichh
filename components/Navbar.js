"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const onSplashEnter = () => setAnimate(true)
    window.addEventListener("splashEntered", onSplashEnter)
    return () => window.removeEventListener("splashEntered", onSplashEnter)
  }, [])

  return (
    <nav className={`navbar-container ${animate ? "fade-slide-in" : ""}`}>
      <div className="nav-container">
        <div className="nav-logo">MrkoRichh</div>

        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          &#9776;
        </div>

        <div className={`nav-links ${isOpen ? "open" : ""}`}>
          <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/music" onClick={() => setIsOpen(false)}>Music</Link>
          <Link href="/tour" onClick={() => setIsOpen(false)}>Tour</Link>
          <Link href="/shop" onClick={() => setIsOpen(false)}>Shop</Link>
        </div>
      </div>
    </nav>
  )
}
