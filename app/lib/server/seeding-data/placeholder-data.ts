/*下面是占位图像数据*/
import avatar from "./placeholder-images/avatar-Iriseplos.jpg";
import avatarCharacter1 from "./placeholder-images/avatar-character-1.png";
import avatarCharacter2 from "./placeholder-images/avatar-character-2.png";
import avatarCharacter3 from "./placeholder-images/avatar-character-3.png";
import avatarCharacter4 from "./placeholder-images/avatar-character-4.png";

import stableDiffusion from "./placeholder-images/stable-diffusion.png";
import { LinkItem } from "../data/definitions";
import { describe } from "node:test";

export { avatar, avatarCharacter1, stableDiffusion };

export const user_link: LinkItem = {
  icon: "person",
  text: "个人设置",
  href: "/dashboard/data/person-setting",
};

/*下面为应用上线后几乎不会改变的数据.尤其是功能列表等,例如侧边栏的"非实验性功能"导航项目*/
export const navigations_stable: LinkItem[] = [
  {
    icon: "dashboard",
    text: "数字人中心",
    href: "/dashboard",
  },
  {
    icon: "forum",
    text: "聊天",
    href: "/dashboard/data/chat-prepare",
  },
  {
    icon: "build",
    text: "自定义角色",
    href: "/dashboard/data/custom/custom-character",
  },
];

export const indirect_links: LinkItem[] = [
  {
    icon: "construction",
    text: "开始聊天",
    href: "/",
  },
  {
    icon: "construction",
    text: "完成创建",
    href: "/",
  },
];

export const dashboard_quicks = [
  { icon: "build", text: "快速创建新角色" },
  { icon: "manage_accounts", text: "管理我的数字人" },
];

/*下面为可变数据*/
export const user_data = {
  name: "Iriseplos",
  characters_hold: 2,
};

export const chat_objects = [
  {
    object: "单人",
    description: "和单个数字人私聊, 可以和TA聊天或者问一些相关专业的问题",
  },
  {
    object: "群聊",
    description: "和多个数字人群聊, 更有氛围感",
  },
];

export const selectable_avatar_list = [
  {
    name: "Kanojo❤️",
    last_chat_time: "2024-9-5 20:49",
    description: "我最好的朋友，会每天陪我聊天",
    avatar_img: avatarCharacter1,
  },
  {
    name: "Udu",
    last_chat_time: "2024-8-19 15:33",
    description: "一位知识经验丰富，非常有爱，耐心的计算机系教授",
    avatar_img: avatarCharacter2,
  },
  {
    name: "Ciylitaco",
    last_chat_time: "2024-9-1 16:29",
    description: "一个理想主义的大学生, 喜欢畅聊未来和研究人文",
    avatar_img: avatarCharacter3,
  },
  {
    name: "李大爷",
    last_chat_time: "2024-9-5 15:33",
    description: "村口老大爷, 吃过的米比我吃过的盐还多",
    avatar_img: avatarCharacter4,
  },
  {
    name: "okie dokie",
    last_chat_time: "2024-8-25 18:22",
    description: "Yes, and I love you",
    avatar_img: avatarCharacter1,
  },
  {
    name: "The_LMAO_girl",
    last_chat_time: "2024-8-17 12:00",
    description: "幽默风趣, 总是能让人大笑",
    avatar_img: avatarCharacter2,
  },
  {
    name: "Steve",
    last_chat_time: "2024-8-31 19:40",
    description: "世界上最饱经风霜的男人",
    avatar_img: avatarCharacter3,
  },
];

export const plugin_list = [
  {
    name: "绘画插件",
    description: "使用Stable Diffusion生成绘画",
  },
  {
    name: "音乐插件",
    description: "使用suno ai生成音乐",
  },
];

export const announcement_part1 = "快来试试";
export const announcement_part2 = "我们的新绘画插件";

//"可变的实验性功能"导航项目
export const navigations_experimental: LinkItem[] = [
  {
    icon: "live_tv",
    text: "直播中心",
    href: "/dashboard/scene/live",
  },
  {
    icon: "neurology",
    text: "知识图谱",
    href: "/dashboard/data/custom/custom-data/knowledge-graph",
  },
];

export const navigations_card_addition: LinkItem[] = [
  {
    icon: "celebration",
    text: "绘画插件新功能", //TODO: 动态改变
    href: "/dashboard/experimental",
  },
];

export const navigations_addtion: LinkItem[] = [
  {
    icon: "settings",
    text: "全局设置",
    href: "/dashboard/settings",
  },
];

export const user_guide_items = [
  {
    title: "如何加载数字人插件后对话?",
    content: "在聊天准备界面, 点击'应用插件'...",
  },
  {
    title: "如何控制数字人?",
    content: "在聊天界面, 数字人形象下方有...",
  },
];

export const recent_character_stats = {
  名称: "Kanojo❤️",
  上次聊天时间: "2024-8-23 10:00:05",
  模式: "闲聊模式",
  应用的插件: "无",
};

/*方便css编写*/

export const now_living = {
  title: "正在直播",
  content: "开发者近期进展",
};
