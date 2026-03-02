"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/context/AuthContext";

type LoginMode = "email" | "matricule";

export default function LoginPage() {
  const t = useTranslations("Auth");
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname.split("/")[1] ?? "fr";

  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState<LoginMode>("email");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const DOMAIN = "@pfoafrica-senegal.com";

  const schema = z.object({
    identifier:
      mode === "email"
        ? z.string().min(2, t("identifier_format_error"))
        : z.string().regex(/^[0-9]+$/, t("matricule_format_error")),
    password: z.string().min(6, t("password_min_error")),
  });

  type FormData = z.infer<typeof schema>;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      setError(null);

      let identifierToSend = data.identifier;

      // 🔥 Ajouter domaine seulement en mode email
      if (mode === "email") {
        identifierToSend = `${data.identifier}${DOMAIN}`;
      }

      await login(identifierToSend, data.password);

      const storedUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      if (storedUser.mustChangePassword) {
        router.push(`/${locale}/reset-password?token=init-token`);
        return;
      }

      router.push(`/${locale}/dashboard`);
    } catch (err: any) {
      if (err.message === "INVALID_CREDENTIALS") {
        setError(t("invalid_credentials"));
      } else {
        setError(t("generic_error"));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* HEADER */}
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold text-gray-800">
          {t("login")}
        </h1>
        <p className="text-gray-500">
          {t("login_subtitle")}
        </p>
      </div>

      {/* MODE SWITCH */}
      <div className="flex bg-gray-100 rounded-lg p-1 w-fit">
        <button
          type="button"
          onClick={() => setMode("email")}
          className={`px-4 py-2 text-sm rounded-md transition ${
            mode === "email"
              ? "bg-white shadow font-medium"
              : "text-gray-500"
          }`}
        >
          {t("email")}
        </button>

        <button
          type="button"
          onClick={() => setMode("matricule")}
          className={`px-4 py-2 text-sm rounded-md transition ${
            mode === "matricule"
              ? "bg-white shadow font-medium"
              : "text-gray-500"
          }`}
        >
          {t("matricule_mode")}
        </button>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-sm">
          {error}
        </div>
      )}

      {/* FORM */}
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6"
      >
        {/* IDENTIFIER */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            {mode === "email" ? t("email") : t("matricule")}
          </label>

          {mode === "email" ? (
            <div className="relative mt-2">
              <Input
                placeholder={mode === "email" ? t("identifier_placeholder") : "10245"}
                {...form.register("identifier")}
                className="h-11 pr-56"
              />
              <span className="absolute right-3 top-3 text-sm text-gray-400">
                {DOMAIN}
              </span>
            </div>
          ) : (
            <Input
              placeholder="10245"
              {...form.register("identifier")}
              className="mt-2 h-11"
            />
          )}

          {form.formState.errors.identifier && (
            <p className="text-sm text-red-500 mt-1">
              {form.formState.errors.identifier.message}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            {t("password")}
          </label>

          <div className="relative mt-2">
            <Input
              type={showPassword ? "text" : "password"}
              {...form.register("password")}
              className="h-11 pr-10"
            />
            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-3 top-3 text-gray-400"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>

          {form.formState.errors.password && (
            <p className="text-sm text-red-500 mt-1">
              {form.formState.errors.password.message}
            </p>
          )}
        </div>

        {/* SUBMIT */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 bg-primary hover:opacity-90 transition"
        >
          {loading ? t("loading") : t("login")}
        </Button>

        {/* FORGOT */}
        <div className="text-center">
          <a
            href={`/${locale}/forgot-password`}
            className="text-sm text-primary hover:underline"
          >
            {t("forgot")}
          </a>
        </div>
      </form>
    </>
  );
}