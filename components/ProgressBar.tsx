import React from 'react'
import styles from "@/styles/ProgressBar.module.css"

export default function ProgressBar() {
  return (
    <div className={styles.barContainer}>
      <div className={styles.step}>
        <div className={styles.numberDone}>
          1
        </div>
        <div className={styles.titleDone}>
          Pet Info
        </div>
      </div>
      <div className={styles.dashContainer}>
        <div className={styles.dash}>

        </div>
      </div>
      <div className={styles.step}>
         <div className={styles.numberActive}>
          2
        </div>
        <div className={styles.titleActive}>
          Preferences
        </div>
      </div>
       <div className={styles.dashContainer}>
        <div className={styles.dash}>

        </div>
      </div>
      <div className={styles.step}>
         <div className={styles.number}>
          3
        </div>
        <div className={styles.title}>
          Ingredients
        </div>
      </div>
       <div className={styles.dashContainer}>
        <div className={styles.dash}>

        </div>
      </div>
      <div className={styles.step}>
         <div className={styles.number}>
          4
        </div>
        <div className={styles.title}>
          Recipe
        </div>
      </div>
    </div>
  )
}
