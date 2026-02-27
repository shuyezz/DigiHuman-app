import {
  fetchAvatarModel,
  fetchChatContext,
  loadPlugins,
} from "@/app/lib/server/data/data";

export default async function ThreeCanvas() {
  const model = await fetchAvatarModel();
  const pluginState = await loadPlugins();
  const chatContext = await fetchChatContext();
  return <>{model.message}</>;
}
