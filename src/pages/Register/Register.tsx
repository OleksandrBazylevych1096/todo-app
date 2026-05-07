import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

import { RegisterForm } from "./RegisterForm";

export function RegisterPage() {
  return (
    <section className="mx-auto grid h-full w-full max-w-md place-items-center">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Create account</CardTitle>
        </CardHeader>
        <CardContent>
          <RegisterForm />
        </CardContent>
      </Card>
    </section>
  );
}
