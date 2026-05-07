import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";

import { LoginForm } from "./LoginForm";

export function LoginPage() {
  return (
    <section className="mx-auto grid h-full w-full max-w-md place-items-center">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </section>
  );
}
