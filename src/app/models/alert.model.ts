export interface Alert {
  id: number;
  title: string;
  host: string;
  severity: string;
  status: string;
  created_at: string;
  diagnostics?: any;
  decision?: {
    root_cause: string;
    downtime_needed: boolean;
    approval_required: boolean;
    runbook_match?: string;
  };
}
