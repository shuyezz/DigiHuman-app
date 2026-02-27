import {
  Avatar,
  AvatarModel,
  AvatarRecentActivity,
  User,
  UserAvatar,
  UserRecentActivity,
  UserVoice,
  Voice,
  Plugin,
  KnowledgeGraph,
  UserKnowledgeGraph,
  UserAvatarModel,
} from "../data/definitions";

export const users: User[] = [
  {
    username: "admin",
    email: "12345@digitalhuman.com",
    password: "123456",
    image_url: "@/user-data/12345@digitalhuman.com/avatar.jpg",
  },
];

export const user_avatars: UserAvatar[] = [
  {
    email: "12345@digitalhuman.com",
    avatar_id: "a5f239ce-ffa2-435f-b24d-eebfe13b2713",
  },
];

export const avatars: Avatar[] = [
  {
    avatar_id: "594e6650-ed8f-49ab-abbe-f4bff9d8a23d",
    avatar_name: "Kanojo❤️",
    avatar_model_id: "39ef8b2d-cb18-4171-af37-d4fc9c428deb",
    avatar_image_url:
      "@/user-data/public/avatars/594e6650-ed8f-49ab-abbe-f4bff9d8a23d/avatar.png",
    avatar_system_prompt: "你现在需要扮演用户的好朋友, 陪他/她聊天",
    avatar_voice_id: "debdf86a-c489-4578-8a38-0e8dca00f80d",
  },
];

export const avatar_models: AvatarModel[] = [
  {
    model_id: "39ef8b2d-cb18-4171-af37-d4fc9c428deb",
    model_name: "一个好看的皮肤",
    model_type: "vrm",
  },
];

export const user_avatar_models: UserAvatarModel[] = [
  {
    model_id: "39ef8b2d-cb18-4171-af37-d4fc9c428deb",
    email: "12345@digitalhuman.com",
  },
];

export const voices: Voice[] = [
  {
    voice_id: "debdf86a-c489-4578-8a38-0e8dca00f80d",
    voice_name: "一个好听的声音",
  },
];

export const user_voices: UserVoice[] = [
  {
    voice_id: "debdf86a-c489-4578-8a38-0e8dca00f80d",
    email: "12345@digitalhuman.com",
  },
];

//最近交互: 测试用, 正式上线后需要删除
export const user_recent_activity: UserRecentActivity[] = [
  {
    email: "12345@digitalhuman.com",
    avatar_id: "594e6650-ed8f-49ab-abbe-f4bff9d8a23d",
    chat_timestamp: "2024-09-01 13:43:04",
  },
]; //后续存入时的时间转换方法: new Date().toISOString().slice(0, 19).replace('T', ' ');

export const avatar_recent_activity: AvatarRecentActivity[] = [
  {
    avatar_id: "594e6650-ed8f-49ab-abbe-f4bff9d8a23d",
    used_plugin_name: null,
    chat_mode: "talk",
    knowledge_graph: null,
  },
];

export const plugins: Plugin[] = [
  {
    plugin_name: "StableDiffusion",
    enabled: false,
    version: "0.0.1",
    is_actively_developed: true,
  },
];

//暂无知识图谱
export const knowledge_graph: KnowledgeGraph[] = [];

export const user_knowledge_graph: UserKnowledgeGraph[] = [];
