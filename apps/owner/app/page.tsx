import { OwnerAuth } from './owner-auth';

/**
 * Business sign-in for owners and branch managers. The front page links here
 * with ?start=1, which skips the merchant landing page, and its footer's Sign in link with
 * ?signin=1, which opens the sign-in form at once (no landing page, no language wheel).
 */
export default async function Page({ searchParams }: { searchParams: Promise<{ start?: string; signin?: string }> }) {
  const { start, signin } = await searchParams;
  return <OwnerAuth fromHome={Boolean(start)} signIn={Boolean(signin)} />;
}
