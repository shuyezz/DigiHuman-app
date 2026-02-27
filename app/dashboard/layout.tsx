"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import useWindow from "../lib/client/hooks/useWindow";
import { useSidebarState } from "../lib/client/states/sidebar-state";
import Sidebar from "../ui/global/sidebar/sidebar";
import BottomNavigation from "../ui/widget/bottomNavigation/bottomNavigation";
import "./dashboard-static.css";
import styles from "./dashboard.module.css";
import { Toaster } from "react-hot-toast";
export const experimental_ppr = true;

export default function Layout({ children }: { children: React.ReactNode }) {
  const { isWidthSufficient } = useWindow();
  const [isSidebarVisible] = useSidebarState((state) => [state.sidebarVisible]);

  return (
    <div
      className={clsx(styles.container, {
        "sidebar-visible-container": isWidthSufficient && isSidebarVisible,
        "sidebar-invisible-container": !(isWidthSufficient && isSidebarVisible),
      })}
      id="root"
    >
      <div className={styles["sidebar-container"]}>
        {isWidthSufficient && isSidebarVisible && <Sidebar></Sidebar>}
      </div>
      <motion.div
        className={clsx(styles["content-container"], {
          "content-container-md": !isWidthSufficient,
        })}
      >
        <div className={styles.content}>{children}</div>
      </motion.div>
      {!isWidthSufficient && <BottomNavigation />}
      <Toaster position="bottom-right" />
    </div>
  );
}
