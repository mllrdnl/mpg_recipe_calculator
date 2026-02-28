import Navbar from '@/components/Navbar'
import PetInfo from '@/components/PetInfo'
import ProgressBar from '@/components/ProgressBar'
import React from 'react'
import styles from "@/styles/Page.module.css"

export default function page() {
  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.pageContent}>
        <ProgressBar />
        
        <PetInfo />  
      </div>
    </div>
  )
}
