import Image from "next/image";
import styles from "./page.module.css";
import SignIn from "@/components/SignIn";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>
        
       <SignIn />
      </main>
    </div>
  );
}
