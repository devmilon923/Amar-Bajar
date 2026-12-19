"use client";

import React, { useState, useRef } from "react";
import { Eye, EyeOff, Lock, Mail, Loader2, ArrowRight } from "lucide-react";
import { useLogin } from "@/lib/query/axios";
import { useRouter } from "next/navigation";

interface AdminLoginFormProps {
  onSuccess?: () => void;
}

export default function AdminLoginForm({ onSuccess }: AdminLoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const route = useRouter();
  // Subtle mouse spotlight tracking
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const login = useLogin();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (!email || !password) {
        throw new Error("Please enter both email and password.");
      }
      const result = await login.mutateAsync({ email, password });
      // Replace with your actual login API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log(result);
      onSuccess?.();
      route.push("/admin");
    } catch (err) {
      console.error(err);
      setError("Invalid credentials. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group/card relative w-full max-w-sm overflow-hidden rounded-xl border border-neutral-200/90 bg-white p-8 shadow-sm transition-all duration-300 ease-out hover:border-neutral-300 hover:shadow-md"
      >
        {/* Subtle monochrome mouse-tracking glow */}
        <div
          className="pointer-events-none absolute -inset-px rounded-xl transition-opacity duration-500"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(320px circle at ${mousePos.x}px ${mousePos.y}px, rgba(23, 23, 23, 0.035), transparent 80%)`,
          }}
        />

        {/* Header */}
        <div className="relative mb-8 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-800 transition-transform duration-300 ease-out group-hover/card:-translate-y-0.5 group-hover/card:border-neutral-300">
            <Lock className="h-5 w-5 transition-transform duration-300 group-hover/card:scale-105" />
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-900">
            Admin Portal
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Sign in to manage your dashboard
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="relative mb-5 animate-in fade-in slide-in-from-top-1 duration-200 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-600">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="relative space-y-5">
          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block cursor-pointer text-xs font-medium text-neutral-700 transition-colors hover:text-neutral-950"
            >
              Email Address
            </label>
            <div className="group/input relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 transition-colors duration-200 group-hover/input:text-neutral-600 group-focus-within/input:text-neutral-900" />
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@company.com"
                className="w-full rounded-lg border border-neutral-200 bg-white py-2.5 pl-9 pr-3 text-sm text-neutral-900 placeholder:text-neutral-400 transition-all duration-200 ease-out hover:border-neutral-400 focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="password"
                className="block cursor-pointer text-xs font-medium text-neutral-700 transition-colors hover:text-neutral-950"
              >
                Password
              </label>
            </div>
            <div className="group/input relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 transition-colors duration-200 group-hover/input:text-neutral-600 group-focus-within/input:text-neutral-900" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-neutral-200 bg-white py-2.5 pl-9 pr-10 text-sm text-neutral-900 placeholder:text-neutral-400 transition-all duration-200 ease-out hover:border-neutral-400 focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-neutral-400 transition-all duration-200 hover:bg-neutral-100 hover:text-neutral-800 active:scale-90 focus:outline-none"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="group/btn flex w-full cursor-pointer items-center justify-center rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-sm active:translate-y-0 active:scale-[0.985] focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-1" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
