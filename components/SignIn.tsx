"use client"

import React from 'react'
import styles from "@/styles/SignIn.module.css"
import { login } from '@/lib/auth-actions'

export default function SignIn() {
  return (
    <div className={styles.container}>Login
      <div>
      Create Account
      </div>
      <div>
        
        <button className={styles.logInBtn}
        onClick={login}
        >
        Log In
        </button>
      </div>


    </div>
  )
}

