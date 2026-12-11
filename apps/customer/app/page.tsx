import { RoleLanding } from './role-landing';
import { Welcome } from './welcome';

/**
 * The front page: choose owner, staff or customer. Customers come back to
 * /?start=1 for the Welcome board: choose a language, then sign up or sign in
 * (ScanJoin, Phase 1). The footer's Sign in link uses /?signin=1: straight to the sign-in form
 * in the language saved earlier, no wheel.
 */
export default async function Page({ searchParams }: { searchParams: Promise<{ start?: string; signin?: string }> }) {
  const { start, signin } = await searchParams;
  if (signin) return <Welcome signIn />;
  return start ? <Welcome /> : <RoleLanding />;
}
