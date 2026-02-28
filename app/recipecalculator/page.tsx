import React from 'react'
import styles from "@/styles/Page.module.css"
import Navbar from '@/components/Navbar'
import Calculator from '@/components/Calculator'

export default function page() {
  return (
    <div className={styles.page}>
      
      <Navbar />
     
      <main className={styles.calcPage}>
      <Calculator />
      </main>
    </div>
  )
}

