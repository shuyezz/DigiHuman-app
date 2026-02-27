import styles from "./knowledge-graph.module.css";
import SidebarControllerWrapper from "@/app/ui/widget/sidebar/sidebarControllerWrapper";
import { MdElevatedButton, MdIcon } from "react-material-web";
import { UploadModel } from "@/app/ui/widget/data/uploadModel";
export default function Page() {
  return (
    <div className={styles.content}>
      <header className={styles.header}>
        <MdIcon className={styles.neurology}>neurology</MdIcon>
        <div className={styles.title}>
          <SidebarControllerWrapper type="expand"></SidebarControllerWrapper>
          <h2>知识图谱构建</h2>
        </div>
        <div className={styles["action-finish"]}>
          <UploadModel />
        </div>
      </header>
      <main className={styles["knowledge-container"]}>
        <h2>显示知识图谱</h2>
      </main>
      <header className={styles.sheader}></header>
      <main className={styles.uploads}>
        <h2>上传知识图谱</h2>
      </main>
      <main className={styles.buttom}>
        <MdElevatedButton className={styles.upload}>
          <MdIcon slot="icon">upload</MdIcon>
          <span>上传知识图谱</span>
        </MdElevatedButton>
      </main>
    </div>
  );
}
