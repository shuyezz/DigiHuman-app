"use client";

import { MdElevatedButton, MdIcon } from "react-material-web";
import styles from "./actionButton.module.css";
import { useRouter } from "next/navigation";

export default function LaunchChat() {
  const router = useRouter();

  return (
    <MdElevatedButton
      className={styles["action-button"]}
      onClick={() => router.push("/dashboard/scene/chat")}
    >
      <MdIcon slot="icon">play_arrow</MdIcon>
      启动聊天
    </MdElevatedButton>
  );
}
