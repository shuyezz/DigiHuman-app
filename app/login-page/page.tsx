//登陆界面
import {
  MdElevatedCard,
  MdFilledButton,
  MdFilledTonalButton,
  MdIcon,
  MdList,
  MdListItem,
  MdOutlinedTextField,
} from "react-material-web";
import styles from "./login.module.css";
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
import LoginButton from "../ui/widget/login/LoginButton";

export default function Page() {
  return (
    <div className={styles.background}>
      <div className={styles.login}>
        <div className={styles["welcome-back"]}>
          <h2>欢迎回来</h2>
          <h3>请登陆后继续</h3>
        </div>

        <div className={styles.email}>
          <MdOutlinedTextField
            type="email"
            placeholder="邮箱"
          ></MdOutlinedTextField>
        </div>
        <div className={styles.password}>
          <MdOutlinedTextField
            type="password"
            placeholder="密码"
          ></MdOutlinedTextField>
        </div>
        {/*<button className={styles["login-button"]}>登录</button>*/}
        <LoginButton></LoginButton>
        <div>
          <button className={styles.register}>注册</button>
        </div>
      </div>

      <div className={styles["left-guide"]}>
        <div className={styles.logo}>
          <h1> Logo</h1>
        </div>
        <div className={styles.welcome}>
          <h2>现在开始体验实时交互数字人</h2>
        </div>
        <div className={styles["know-us"]}>
          <a href="">了解我们</a>
        </div>
      </div>
      <div className={styles["function-bar"]}>
        <div className={styles["real-time-image"]}>实时形象</div>
        <div className={styles["all-around-artist"]}>全能艺术家</div>
        <div className={styles["custom-image"]}>自定义形象</div>
        <div className={styles["question-answer"]}>知识问答</div>
      </div>
    </div>
  );
}
