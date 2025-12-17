"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-xl p-10 max-w-lg text-center space-y-6">
        <h1 className="text-4xl font-extrabold text-gray-900">
          Task Management System
        </h1>
        <p className="text-gray-600 text-lg">
          This is a full-stack assessment project. Manage workspaces, projects,
          and tasks efficiently. Log in to continue.
        </p>
        <Button
          size="lg"
          className="bg-primary hover:bg-primary/90 text-white"
          onClick={() => router.push("/login")}
        >
          Go to Login
        </Button>
      </div>
    </div>
  );
}
