import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Home from "@/components/home";
import styles from "./preview.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Poppins Homepage Preview | CEO Marketing",
  robots: { index: false, follow: false },
};

export default function PoppinsPreview() {
  return (
    <div className={styles.preview + " " + poppins.className} style={{ fontFamily: poppins.style.fontFamily }}>
      <Home />
    </div>
  );
}
