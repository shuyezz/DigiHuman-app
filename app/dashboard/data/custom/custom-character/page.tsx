import styles from "./custom-character.module.css";
import SidebarControllerWrapper from "@/app/ui/widget/sidebar/sidebarControllerWrapper";
import { MdIcon, MdPrimaryTab, MdTabs } from "react-material-web";
import { FinishBuild } from "@/app/ui/widget/data/finishBuild";
export default function Page() {
  return (
    <div className={styles.content}>
      <header className={styles.header}>
        <MdIcon className={styles.build}>build</MdIcon>
        <div className={styles.title}>
          <SidebarControllerWrapper type="expand"></SidebarControllerWrapper>
          <h2>自定义角色</h2>
        </div>
        <div className={styles["action-finish"]}>
          <FinishBuild />
        </div>
      </header>
      <main className={styles["custom-container"]}></main>
      <header className={styles.sheader}>
        <MdTabs className={styles.MdPrimaryTabs}>
          <MdPrimaryTab className={"MdPrimaryTab-1"}>上传皮肤</MdPrimaryTab>
          <MdPrimaryTab className={"MdPrimaryTab-2"}>上传VRM模型</MdPrimaryTab>
        </MdTabs>
      </header>
      <main className={styles.uploads}></main>
    </div>
  );
}
