export const analytics = {
  enabled: false,
  provider: "ga" as const,
  measurementId: "",
};

export function trackEvent(_eventName: string, _params?: Record<string, unknown>) {
  if (!analytics.enabled) return;
  // TODO: подключить после получения ID и решения владельца.
}
