"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";

import { Card } from "@/components/ui/card";

import { loginSchema, LoginSchemaType } from "@/schema/authSchema";

import { useAuthStore } from "@/store/authStore";

import { FormInput } from "@/components/form/FormInput";
import PasswordInput from "@/components/form/FormPasswordInput";
import Link from "next/link";
import { loginAction } from "@/actions/authActions";
import { useEffect } from "react";

export default function LoginPage() {
  const router = useRouter();
  const { login, token } = useAuthStore((state) => state);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
  });

  // 🔐 React Query mutation
  const {
    mutate: loginMutation,
    isPending,
    error,
    isError,
  } = useMutation({
    mutationFn: loginAction,
    onSuccess: (data) => {
      login(data.token); // Zustand handles persistence
      router.push("/dashboard");
    },
  });

  const onSubmit = (data: LoginSchemaType) => {
    loginMutation(data);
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
            Workspace Task Management System
          </p>
        </div>
        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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

          <Button
            type="submit"
            className="w-full bg-rose-600 hover:bg-rose-700"
            disabled={isPending}
          >
            {isPending ? "Signing in..." : "Sign in"}
          </Button>

          {isError && (
            <p className="text-sm text-destructive text-center">
              {error instanceof Error
                ? error.message
                : "An unexpected error occurred."}
            </p>
          )}
        </form>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link href="/register" className="text-rose-600 hover:underline">
            Register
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
