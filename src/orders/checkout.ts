import { type ChargeAttempt, shouldRetryCharge } from "../payments/retry.js";

/** Decide whether checkout should submit the charge again after a transport failure. */
export function nextCheckoutStep(attempt: ChargeAttempt): "retry" | "fail" {
  return shouldRetryCharge(attempt) ? "retry" : "fail";
}

/** Handle a Retry button press by evaluating checkout with the next attempt for this key. */
export function onRetryClick(idempotencyKey: string, attempt: number): "retry" | "fail" {
  return nextCheckoutStep({ idempotencyKey, attempt: attempt + 1 });
}
