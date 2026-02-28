import React from 'react'
import styles from "@/styles/Calculator.module.css"


export default function Calculator() {
  return (
    <div className={styles.caclContainer}>
      
      Calculator
      <div className={styles.ingredientContainer}>
        Protein
        <div className={styles.ingredientSet}>
          <div className={styles.indivIngredient}>Beef</div>
          <div className={styles.indivIngredient}>Chicken</div>
          <div className={styles.indivIngredient}>Turkey</div>
          <div className={styles.indivIngredient}>Pork</div>
        </div>
      </div>
      <div className={styles.ingredientContainer}>
        Grain or Grain-Free
      </div>
      <div className={styles.ingredientContainer}>
        Grain or Fiber
        <div className={styles.ingredientSet}>
          <div className={styles.indivIngredient}>Brown Rice</div>
          <div className={styles.indivIngredient}>Oats</div>
          <div className={styles.indivIngredient}>Russet Potatoes</div>
          <div className={styles.indivIngredient}>Sweet Potatoes</div>
        </div>
      </div>
      <div className={styles.ingredientContainer}>
        Veggies & Fruits
        <div className={styles.ingredientSet}>
          <div className={styles.indivIngredient}>Grean Beans</div>
          <div className={styles.indivIngredient}>Carrots</div>
          <div className={styles.indivIngredient}>Red Bell Peppers</div>
          <div className={styles.indivIngredient}>Blueberries</div>
        </div>
      </div>
    </div>
  )
}
