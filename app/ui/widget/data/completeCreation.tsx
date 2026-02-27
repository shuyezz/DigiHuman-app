"use client";

import { MdElevatedButton, MdIcon } from "react-material-web";
import styles from "./actionButton.module.css";

export default function CompleteCreation() {
  return (
    <MdElevatedButton className={styles["action-button"]}>
      <MdIcon slot="icon">check</MdIcon>
      完成创建
    </MdElevatedButton>
  );
}
