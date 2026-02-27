import {
  MdElevatedButton,
  MdIcon,
  MdList,
  MdListItem,
} from "react-material-web";
import styles from "./overview.module.css";
import {
  avatarCharacter1,
  dashboard_quicks,
  navigations_stable,
  now_living,
  user_data,
  user_guide_items,
} from "@/app/lib/server/seeding-data/placeholder-data";
import GuideItem from "@/app/ui/widget/dashboard/guideitem";
import Image from "next/image";
import CharacterStat from "@/app/ui/widget/dashboard/characterStat";
import SidebarControllerWrapper from "@/app/ui/widget/sidebar/sidebarControllerWrapper";

export default function Page() {
  return (
    <div className={styles.content}>
      <div className={styles.info}>
        <header className={styles.header}>
          <div className={styles["title-area"]}>
            <SidebarControllerWrapper type="expand"></SidebarControllerWrapper>
            <div className={styles.logo}>LOGO</div>
          </div>
          <div className={styles.title}>
            <MdIcon>{navigations_stable[0].icon}</MdIcon>
            <h2>{navigations_stable[0].text}</h2>
          </div>
          <span>{`欢迎回来, ${user_data.name}!`}</span>
        </header>
        <main className={styles.main}>
          <div className={styles.wizard}>
            <blockquote className={styles["initial-use-tip"]}>
              <MdIcon>lightbulb</MdIcon>
              <span>初次尝试我们的数字人吗? 来看看我们的指南!</span>
            </blockquote>
            <div className={styles.guides}>
              {user_guide_items.map((item) => (
                <GuideItem
                  key={item.title + item.content}
                  title={<h3>{item.title}</h3>}
                  content={item.content}
                ></GuideItem>
              ))}
            </div>
          </div>
          <div className={styles.status}>
            <div className={styles["recent-updates"]}>这里将展示最近更新</div>
            <div className={styles.live}>
              <div className={styles["video-placeholder"]}>
                <MdIcon>play_circle</MdIcon>
              </div>
              <div className={styles["live-info"]}>
                <span>{now_living.title}</span>
                <span>{}</span>
              </div>
            </div>
          </div>
          {/*临时*/}
          <div>
            <div className={styles.temp}>placeholder</div>
          </div>
        </main>
      </div>
      <div className={styles.shortcuts}>
        <div className={styles["recent-chat"]}>
          <div className={styles["avatar-container"]}>
            <Image
              src={avatarCharacter1}
              alt={"占位符头像"}
              className={styles.avatar}
            ></Image>
          </div>
          <div className={styles["stats-container"]}>
            <CharacterStat />
          </div>
          <div className={styles["action-container"]}>
            <MdElevatedButton className={styles.action}>
              <MdIcon slot="icon">play_arrow</MdIcon>
              继续聊天
            </MdElevatedButton>
          </div>
        </div>
        <div className={styles["quicks"]}>
          <h3>快速操作</h3>
          <MdList>
            {dashboard_quicks.map((item) => (
              <MdListItem key={item.icon + item.text}>
                <MdIcon slot="start">{item.icon}</MdIcon>
                {item.text}
              </MdListItem>
            ))}
          </MdList>
        </div>
      </div>
    </div>
  );
}
