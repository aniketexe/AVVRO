import { LoginForm } from "@/modules/auth/components/login-form";

type LoginSearchParams = Promise<{ error?: string | string[]; next?: string | string[] }>;

export default async function LoginPage({ searchParams }: { searchParams: LoginSearchParams }) {
  const params = await searchParams;
  const error = Array.isArray(params.error) ? params.error[0] : params.error;
  const requestedNext = Array.isArray(params.next) ? params.next[0] : params.next;
  const next = requestedNext?.startsWith("/") && !requestedNext.startsWith("//") ? requestedNext : "/calendar";

  return <LoginForm initialError={error ?? null} nextPath={next} />;
}
