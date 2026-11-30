// Non-secret dashboard defaults. Configure targets, branch scope, and token in the UI.
window.NAIS_DASH_CONFIG = {
  targets: "nais",
  branchMode: "default", // "default" | "all"
  cacheTtlMinutes: 15, // Full reconciliation interval.
  autoRefreshSeconds: 30, // Visible, authenticated tabs only; 0 disables polling.
};
