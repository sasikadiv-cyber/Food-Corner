export function createDemoReference(kind: "ORDER" | "TABLE") {
  const unique = typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID().slice(0, 8).toUpperCase()
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`.toUpperCase();
  return `FZ-${kind}-DEMO-${unique}`;
}

export function saveDemoRecord(key: string, value: unknown) {
  const saved: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
  const records = Array.isArray(saved) ? saved : [];
  records.push(value);
  window.localStorage.setItem(key, JSON.stringify(records.slice(-10)));
}
