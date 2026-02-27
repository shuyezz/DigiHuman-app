import {
  MdElevatedCard,
  MdFilledButton,
  MdIcon,
  MdList,
  MdListItem,
} from "react-material-web";
import styles from "./chat-prepare.module.css";
import {
  chat_objects,
  indirect_links,
  plugin_list,
  selectable_avatar_list,
} from "@/app/lib/server/seeding-data/placeholder-data";
import LaunchChat from "@/app/ui/widget/data/launchChat";
import SidebarControllerWrapper from "@/app/ui/widget/sidebar/sidebarControllerWrapper";
import Image from "next/image";
import Description from "@/app/ui/widget/data/description";

export default function Page() {
  return (
    <div className={styles.content}>
      <header className={styles.header}>
        <div className={styles.title}>
          <SidebarControllerWrapper type="expand"></SidebarControllerWrapper>
          <MdIcon>{indirect_links[0].icon}</MdIcon>
          <h2>{indirect_links[0].text}</h2>
        </div>
        <div className={styles["action-start"]}>
          <LaunchChat />
        </div>
      </header>
      <main className={styles["config-container"]}>
        <div className={styles.config}>
          <div className={styles["chat-group"]}>
            <div className={styles["selectors-header"]}>
              <h3>选择聊天模式</h3>
            </div>
            <div className={styles["chat-group-content"]}>
              {chat_objects.map((object) => (
                <MdElevatedCard
                  className={styles["group-card"]}
                  key={object.description + object.object}
                >
                  <h3>{object.object}</h3>
                  <p>{object.description}</p>
                  <MdIcon className={styles.checkmark}>check_circle</MdIcon>
                </MdElevatedCard>
              ))}
            </div>
          </div>
          <div className={styles["avatar-selector"]}>
            <div className={styles["selectors-header"]}>
              <h3>选择角色</h3>
              <div className={styles["a-s-actions-container"]}>
                <MdFilledButton className={styles["action-buttons"]}>
                  <MdIcon slot="icon">manage_accounts</MdIcon>
                  管理角色
                </MdFilledButton>
                <MdFilledButton className={styles["action-buttons"]}>
                  <MdIcon slot="icon">open_in_full</MdIcon>
                  全部显示
                </MdFilledButton>
              </div>
            </div>
            <div className={styles["avatar-selector-content"]}>
              {selectable_avatar_list.map((avatar) => (
                <MdElevatedCard
                  className={styles["group-card"]}
                  key={avatar.name + avatar.last_chat_time}
                >
                  <div className={styles["a-s-content-wrapper"]}>
                    <Image
                      src={avatar.avatar_img}
                      alt="头像"
                      className={styles["avatar-img"]}
                    />
                    <div className={styles["avatar-info-container"]}>
                      <strong>{avatar.name}</strong>
                      <span>
                        <strong>上次聊天</strong> {avatar.last_chat_time}
                      </span>
                      <p>{avatar.description}</p>
                    </div>
                  </div>
                </MdElevatedCard>
              ))}
            </div>
          </div>
          <div className={styles["small-selector-container"]}>
            <div className={styles["plugin-selector"]}>
              <div className={styles["selectors-header"]}>
                <h3>选择插件</h3>
              </div>
              <MdList className={styles["plugin-selector-content"]}>
                {plugin_list.map((plugin) => (
                  <MdListItem
                    type="button"
                    key={plugin.description + plugin.name}
                  >
                    <div slot="headline">{plugin.name}</div>
                    <div slot="supporting-text">{plugin.description}</div>
                  </MdListItem>
                ))}
              </MdList>
            </div>
            <div className={styles["mode-selector"]}>
              <div className={styles["selectors-header"]}>
                <h3>初始聊天模式</h3>
              </div>
              <MdList className={styles["mode-selector-content"]}>
                <MdListItem type="button">
                  <div>闲聊模式</div>
                </MdListItem>
                <MdListItem type="button">
                  <div>知识问答</div>
                </MdListItem>
              </MdList>
            </div>
          </div>
        </div>
        <Description />
        {/*TODO: 大小屏适应: 大屏当鼠标悬停时显示信息在侧边, 小屏当点击展开时将信息显示在每个区域的下方*/}
      </main>
    </div>
  );
}
