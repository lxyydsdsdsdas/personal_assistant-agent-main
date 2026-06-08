const { contextBridge } = require("electron");

function argValue(prefix) {
  const found = process.argv.find((arg) => arg.startsWith(prefix));
  return found ? found.slice(prefix.length) : "";
}

contextBridge.exposeInMainWorld("personalAssistantDesktop", {
  platform: process.platform,
  webuiUrl: argValue("--personal-assistant-webui-url="),
});
