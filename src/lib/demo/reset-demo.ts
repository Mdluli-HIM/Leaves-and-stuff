export function resetDemoData() {
  if (typeof window === "undefined") return;

  window.localStorage.removeItem("premium-cannabis-demo-state");
  window.location.reload();
}
