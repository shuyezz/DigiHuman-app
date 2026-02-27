"use client";

import { MdElevatedButton, MdIcon, MdOutlinedButton } from "react-material-web";
import styles from "./finishLogout.module.css";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
//0. 导入toast库, 用于使用toast提示信息框
import toast from "react-hot-toast";

export function finishLogout() {
  const router = useRouter();

  //创建一个回调函数, 用户处理点击"创建完成"按钮的事件
  const handleClick = useCallback((e: React.MouseEvent) => {
    //1. 弹出一条提示信息，用于询问用户是否要跳转到聊天页面
    toast.success(
      //2. 使用(t) => ()回调函数进行自定义显示的内容
      (t) => (
        <div className={styles.toast}>
          成功登出
          <MdOutlinedButton
            className={styles["toast-icon"]}
            onClick={() => {
              toast.dismiss(t.id);
              router.push("app/login-page");
            }}
          >
            <MdIcon slot="icon">login</MdIcon>
            重新登陆
          </MdOutlinedButton>
        </div>
      ),
      //3. 设置额外参数和toast的样式
      {
        duration: 6000,
        style: {
          borderRadius: "24px",
          background: "var(--md-sys-color-tertiary-container, #333)",
          color: "var(--text-color)",
        },
      }
    );
  }, []);

  return (
    <>
      <MdElevatedButton
        className={styles["launch-button"]}
        onClick={handleClick}
      >
        <MdIcon slot="icon">check</MdIcon>
      </MdElevatedButton>
    </>
  );
}
