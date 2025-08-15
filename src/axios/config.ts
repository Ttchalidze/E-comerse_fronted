export function getApiBaseUrl(): string {
  const fromWindow = window?.__APP_CONFIG__?.API_URL;
  if (fromWindow && typeof fromWindow === "string") {
    return fromWindow;
  }
  const fromEnv = import.meta.env.VITE_API_URL as string | undefined;
  if (fromEnv) {
    return fromEnv;
  }
  return "http://localhost:3000/api";
}
