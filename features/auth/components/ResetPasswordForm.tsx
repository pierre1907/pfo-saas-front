"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useState, useMemo } from "react";
import { Eye, EyeOff, CheckCircle, XCircle, Loader2, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ResetPasswordPage() {
    const t = useTranslations("Auth");
    const searchParams = useSearchParams();
    const router = useRouter();

    const isDev = process.env.NODE_ENV === "development";
    const token = searchParams.get("token") ?? (isDev ? "dev-token" : null);

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const schema = z
        .object({
            password: z
                .string()
                .regex(
                    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                    t("password_strength_error")
                ),
            confirmPassword: z.string()
        })
        .refine((data) => data.password === data.confirmPassword, {
            message: t("password_match_error"),
            path: ["confirmPassword"]
        });

    type FormData = z.infer<typeof schema>;

    const form = useForm<FormData>({
        resolver: zodResolver(schema),
        mode: "onChange"
    });

    const passwordValue = form.watch("password") || "";

    // 🔥 Password strength logic
    const strength = useMemo(() => {
        const checks = {
            length: passwordValue.length >= 8,
            uppercase: /[A-Z]/.test(passwordValue),
            number: /\d/.test(passwordValue),
            special: /[@$!%*?&]/.test(passwordValue)
        };

        const score = Object.values(checks).filter(Boolean).length;

        return { checks, score };
    }, [passwordValue]);

    const strengthColor =
        strength.score === 4
            ? "bg-green-500"
            : strength.score >= 2
                ? "bg-yellow-500"
                : "bg-red-500";

    const onSubmit = async (data: FormData) => {
        setLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 1200));

        setLoading(false);
        setSubmitted(true);

        setTimeout(() => {
            const pathname = window.location.pathname;
            const locale = pathname.split("/")[1] ?? "fr";
            router.replace(`/${locale}/login`);
        }, 1500);
    };

    if (!token) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-600">
                {t("invalid_token")}
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-300">

            <button
                type="button"
                onClick={() => router.push(`/${locale}/login`)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition"
            >
                <ArrowLeft size={16} />
                {t("back_to_login")}
            </button>
            
            <div>
                <h1 className="text-4xl font-semibold">
                    {t("reset_title")}
                </h1>
                <p className="text-muted-foreground mt-2">
                    {t("reset_subtitle")}
                </p>
            </div>

            {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-700 animate-in fade-in duration-300">
                    {t("reset_success")}
                </div>
            ) : (
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                >
                    {/* PASSWORD */}
                    <div>
                        <label className="text-sm font-medium">
                            {t("new_password")}
                        </label>

                        <div className="relative mt-2">
                            <Input
                                type={showPassword ? "text" : "password"}
                                {...form.register("password")}
                                className="h-11 pr-10"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3 text-muted-foreground"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        {/* 🔥 Strength bar */}
                        <div className="mt-3 h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className={`h-full transition-all duration-300 ${strengthColor}`}
                                style={{ width: `${(strength.score / 4) * 100}%` }}
                            />
                        </div>

                        {/* 🔥 Checklist */}
                        <div className="mt-3 space-y-1 text-xs">
                            {Object.entries(strength.checks).map(([key, valid]) => (
                                <div key={key} className="flex items-center gap-2">
                                    {valid ? (
                                        <CheckCircle size={14} className="text-green-500" />
                                    ) : (
                                        <XCircle size={14} className="text-red-400" />
                                    )}
                                    <span>
                                        {t(`password_rule_${key}`)}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {form.formState.errors.password && (
                            <p className="text-sm text-red-500 mt-2">
                                {form.formState.errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* CONFIRM */}
                    <div>
                        <label className="text-sm font-medium">
                            {t("confirm_password")}
                        </label>

                        <div className="relative mt-2">
                            <Input
                                type={showConfirm ? "text" : "password"}
                                {...form.register("confirmPassword")}
                                className="h-11 pr-10"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirm(!showConfirm)}
                                className="absolute right-3 top-3 text-muted-foreground"
                            >
                                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        {form.formState.errors.confirmPassword && (
                            <p className="text-sm text-red-500 mt-2">
                                {form.formState.errors.confirmPassword.message}
                            </p>
                        )}
                    </div>

                    <Button
                        disabled={!form.formState.isValid || loading}
                        className="w-full h-11 transition-all"
                    >
                        {loading ? (
                            <Loader2 className="animate-spin" size={18} />
                        ) : (
                            t("reset_button")
                        )}
                    </Button>
                </form>
            )}
        </div>
    );
}