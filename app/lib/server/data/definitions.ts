import { Url } from "next/dist/shared/lib/router/router";

/* 数据格式定义文件 */

//为了模拟暂时使用只有一个"message"
export type Model = {
  message: string;
};

//"获取错误"类型
export type Error = {
  errorMsg: string;
};

export type LinkItem = {
  icon: string;
  text: string;
  href: Url;
};

export type User = {
  username: string;
  email: string;
  password: string; //需要哈希
  image_url: string;
};

export type UserAvatar = {
  email: string;
  avatar_id: string;
};

export type Avatar = {
  avatar_id: string;
  avatar_name: string;
  avatar_image_url: string;
  avatar_model_id: string;
  avatar_system_prompt: string;
  avatar_voice_id: string;
};

export type AvatarModel = {
  model_id: string;
  model_name: string;
  model_type: "image" | "vrm";
};

export type UserAvatarModel = {
  model_id: string;
  email: string;
};

export type Voice = {
  voice_id: string;
  voice_name: string;
};

export type UserVoice = {
  voice_id: string;
  email: string;
};

export type UserRecentActivity = {
  email: string;
  avatar_id: string;
  chat_timestamp: string;
};

export type AvatarRecentActivity = {
  avatar_id: string;
  used_plugin_name: string | null;
  chat_mode: "talk" | "answer";
  knowledge_graph: string | null;
};

export type Plugin = {
  plugin_name: string;
  enabled: boolean;
  version: string;
  is_actively_developed: boolean;
};

export type KnowledgeGraph = {
  knowledge_graph_id: string;
  knowledge_graph_name: string;
};

export type UserKnowledgeGraph = {
  email: string;
  knowledge_graph_id: string;
};
