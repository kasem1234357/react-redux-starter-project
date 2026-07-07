const STAGE_LINK = "https://stage"
const DEV_LINK = "https://dev"
const LIVE_LINK = "https://live"
export const baseURL:
  | "https://live"
  | "https://stage"
  | "https://dev" = "https://live";

export const SOCKET_URL = "wss://dev/websocket/";
export const LOGIN = "auth/login";
export const REGISTER = "auth/register";
export const VERFIY = "auth/verification";

export const COURT = "club/court";

// club
export const CREATE_CLUB = "club";

// pricing
export const PRICING = "/club/pricelists";
const enviromentLinkType = () => {
  //@ts-ignore
  if (baseURL === STAGE_LINK) {
    return "stage";
    //@ts-ignore
  } 
  //@ts-ignore
  else if (baseURL === DEV_LINK) {
    return "dev";
  } else if (baseURL === LIVE_LINK) {
    return "live";
  }
};
const linkType = enviromentLinkType();

// Store original console methods
const originalConsole: any = { ...console };

// Override the global console
window.console = new Proxy(console, {
  get(target, prop: string) {
    const disabledMethods = ["log", "warn", "error", "info", "debug", "trace"];

    if (disabledMethods.includes(prop)) {
      if (linkType === "live") {
        return () => {}; // Return empty function in live
      }
    }

    // Return original method for other cases
    return originalConsole[prop];
  },
});
