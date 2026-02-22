import React from 'react'
import styles from "@/styles/Navbar.module.css"
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className={styles.navContainer}>
      <div className={styles.logo}>
        <Link href={"/"}>MPG</Link>
      </div>

      <div className={styles.otherNavs}>
        <div className={styles.navButton}>
          My Recipes
          </div>
          <div className={styles.navButton}>
            Logout
          </div>
      </div>
    </nav>
  )
}

