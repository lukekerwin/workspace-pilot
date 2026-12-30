import { ensureClientSettingsHydrated, persistClientSettingsUpdate } from "../hooks/useSettings";

export async function completeOnboarding(): Promise<boolean> {
  await ensureClientSettingsHydrated();
  const onboardingCompletedAt = new Date().toISOString();
  let first = false;
  await persistClientSettingsUpdate((current) => {
    first = current.onboardingCompletedAt === null;
    return first ? { ...current, onboardingCompletedAt } : current;
  });
  return first;
}
