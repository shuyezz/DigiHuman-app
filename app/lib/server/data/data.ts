/* 执行各个数据操作的文件 */

import { Model, Error } from "./definitions";

//拉取保存的上下文
export async function fetchChatContext() {
  return new Promise<string>((resolve) => {
    // 模拟网络延迟 2 秒
    setTimeout(() => {
      resolve("数据已成功获取");
    }, 2000);
  });
}

//加载插件
export async function loadPlugins() {
  return new Promise<string>((resolve) => {
    // 模拟加载 2 秒
    setTimeout(() => {
      resolve("数据已成功获取");
    }, 2000);
  });
}

//拉取3D模型
export async function fetchAvatarModel() {
  return new Promise<Model>((resolve) => {
    // 模拟网络延迟 5 秒
    setTimeout(() => {
      const model: Model = { message: "数据已成功获取" };
      resolve(model);
    }, 5000);
  });
}

//拉取用户名
export async function fetchUserData() {
  return new Promise<Error>((resolve) => {
    // 模拟网络延迟 1 秒
    // TODO: 返回真正的用户名
    setTimeout(() => {
      const error: Error = {
        errorMsg: "获取用户名失败😣",
      };
      resolve(error);
    }, 1000);
  });
}
