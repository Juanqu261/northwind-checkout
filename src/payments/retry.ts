export interface ChargeAttempt {
  idempotencyKey: string;
  attempt: number;
  /** The charge a previous attempt created, if any. */
  previousChargeId: string | null;
}

/** Retry transport failures without creating more than one charge per attempt key. */
export function shouldRetryCharge(attempt: ChargeAttempt): boolean {
  if (attempt.previousChargeId !== null) return false;
  return attempt.idempotencyKey.length > 0 && attempt.attempt < 3;
}
