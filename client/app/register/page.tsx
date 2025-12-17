"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormInput } from "@/components/form/FormInput";
import PasswordInput from "@/components/form/FormPasswordInput";

import Link from "next/link";

import { registerSchema, RegisterSchemaType } from "@/schema/authSchema";
import { registerAction } from "@/actions/authActions";
import { toast } from "sonner";
import { getErrorMessage } from "@/utils/error";
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";

export default function RegisterPage() {
  const router = useRouter();
  const { token } = useAuthStore((state) => state);

  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm<RegisterSchemaType>({
    resolver: zodResolver(registerSchema),
  });

  const {
    mutate: registerMutation,
    isPending,
    error,
    isError,
  } = useMutation({
    mutationFn: registerAction,
    onSuccess: (data) => {
      toast.success(data.msg);
      router.push("/dashboard");
    },
  });

  const onSubmit = (data: RegisterSchemaType) => {
    registerMutation(data);
  };

  // 🔹 Redirect if token exists
  useEffect(() => {
    if (token) {
      router.push("/dashboard");
    }
  }, [token, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md p-8 shadow-sm border">
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-semibold text-rose-600">
            Red Star Technology
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Create your account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <FormInput
            label="Full Name"
            placeholder="John Doe"
            registration={register("name")}
            error={errors.name?.message}
          />

          <FormInput
            label="Email"
            placeholder="you@company.com"
            registration={register("email")}
            error={errors.email?.message}
          />

          <PasswordInput
            label="Password"
            name="password"
            placeholder="••••••••"
            register={register("password")}
            error={errors.password?.message}
          />

          <PasswordInput
            label="Confirm Password"
            name="confirmPassword"
            placeholder="••••••••"
            register={register("confirmPassword")}
            error={errors.confirmPassword?.message}
          />

          <Button
            type="submit"
            className="w-full bg-rose-600 hover:bg-rose-700"
            disabled={isPending}
          >
            {isPending ? "Creating account..." : "Register"}
          </Button>

          {isError && (
            <p className="text-sm text-destructive text-center">
              {getErrorMessage(error)}
            </p>
          )}
        </form>

        {/* Link to login */}
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="text-rose-600 hover:underline">
            Sign in
          </Link>
        </p>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>Secure access for workspace members only</p>
        </div>
      </Card>
    </div>
  );
}
