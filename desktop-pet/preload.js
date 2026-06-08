const { contextBridge } = require("electron");

function argValue(prefix) {
  const found = process.argv.find((arg) => arg.startsWith(prefix));
  return found ? found.slice(prefix.length) : "";
}

const root = argValue("--personal-assistant-root=") || process.env.PERSONAL_ASSISTANT_AGENT_ROOT || "";
const webuiUrl = argValue("--personal-assistant-webui-url=") || process.env.PERSONAL_ASSISTANT_AGENT_WEBUI_URL || "http://127.0.0.1:8765";
const assetBaseUrl = argValue("--personal-assistant-asset-base-url=");

contextBridge.exposeInMainWorld("personalAssistantPet", {
  root,
  webuiUrl,
  assetBaseUrl,
});
