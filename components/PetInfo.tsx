import React from 'react'
import styles from "@/styles/PetInfo.module.css"
import { Heart } from "lucide-react"

export default function PetInfo() {
  return (
    <div className={styles.infoContainer}>
      <div className={styles.header}>
        <div className={styles.heart}>
          <Heart size={42} fill="#fff"/>
        </div>
        <div className={styles.headerText}>
          <h3>Tell Us About Your Pet</h3>
        <p>We&apos;ll use this information to create the perfect recipe.</p>
        </div>
      </div>
      
      <div className={styles.petName}>
        Pet Name
      </div>
      <div>
        Species
      </div>
      <div>
        Age and Weight
      </div>
      <div>
        Activity Levels
      </div>
      <div>
        Health Goals
      </div>
      <div>Continue Button</div>
      </div>
  )
}
