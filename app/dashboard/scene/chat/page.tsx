import {
  MdFilledIconButton,
  MdIcon,
  MdIconButton,
  MdOutlinedSegmentedButton,
  MdOutlinedSegmentedButtonSet,
  MdOutlinedTextField,
  MdRipple,
} from "react-material-web";
import styles from "./chat.module.css";
import {
  avatarCharacter1,
  navigations_stable,
} from "@/app/lib/server/seeding-data/placeholder-data";
import { user_avatars } from "@/app/lib/server/seeding-data/seeding-data";
import Image from "next/image";
import SidebarControllerWrapper from "@/app/ui/widget/sidebar/sidebarControllerWrapper";
import { Suspense } from "react";
import CanvasLoadingFallback from "@/app/ui/widget/chat/CanvasLoadingFallback";
import ThreeCanvas from "@/app/ui/widget/chat/ThreeCanvas";

//TODO: 添加[id]动态路由, id是角色的ID, 以便双端确定目前正在和哪个角色交互

export default function Page() {
  return (
    <div className={styles.content}>
      <div className={styles["interact-container"]}>
        <header className={styles.header}>
          <div className={styles.title}>
            <SidebarControllerWrapper type="expand"></SidebarControllerWrapper>
            <MdIcon>{navigations_stable[1].icon}</MdIcon>
            <h2>{navigations_stable[1].text}</h2>
          </div>
          <div className={styles.actions}>
            <MdOutlinedSegmentedButtonSet className={styles.modes}>
              <MdOutlinedSegmentedButton label="闲聊模式" noCheckmark />
              <MdOutlinedSegmentedButton label="知识问答" noCheckmark />
            </MdOutlinedSegmentedButtonSet>
            <div className={styles["switch-avatar-container"]}>
              {/*TODO: 从路径获取当前选中的角色 */}
              {user_avatars.map((avatar) => {
                return (
                  <div
                    className={styles["avatar-badge"]}
                    key={avatar.avatar_id}
                  >
                    <Image
                      src={avatarCharacter1}
                      alt="an avatar"
                      className={styles["avatar-image"]}
                    />
                    <Image
                      src="/check_circle.svg"
                      alt="√"
                      width={16}
                      height={16}
                      className={styles.checkmark}
                    ></Image>
                    <MdRipple></MdRipple>
                  </div>
                );
              })}
              {/*TODO: 只有当头像列表显示不下的时候才显示展开按钮 */}
              {
                <MdFilledIconButton>
                  <MdIcon>more_horiz</MdIcon>
                </MdFilledIconButton>
              }
            </div>
          </div>
        </header>
        <main className={styles.scene}>
          <div className={styles.canvas}>
            {/*TODO: 数字人显示的画布*/}
            <Suspense fallback={<CanvasLoadingFallback />}>
              <ThreeCanvas></ThreeCanvas>
            </Suspense>
          </div>
          <div className={styles["scene-actions"]}>
            <MdIconButton>
              <MdIcon>photo_camera</MdIcon> {/*TODO: 截图功能*/}
            </MdIconButton>
            <MdIconButton>
              <MdIcon>center_focus_strong</MdIcon> {/*TODO: 相机聚焦机制 */}
            </MdIconButton>
            <MdIconButton>
              <MdIcon>volume_up</MdIcon> {/*TODO: 开关声音机制 */}
            </MdIconButton>
          </div>
        </main>
      </div>
      <section className={styles["chat-container"]}>
        <div className={styles["chat-history"]}></div>
        <div className={styles["chat-input"]}>
          <MdOutlinedTextField
            placeholder="在这里输入来聊天..."
            className={styles["text-input"]}
          />
          <MdFilledIconButton className={styles["voice-input"]}>
            <MdIcon>mic</MdIcon>
          </MdFilledIconButton>
        </div>
      </section>
    </div>
  );
}
