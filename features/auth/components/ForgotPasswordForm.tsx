"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useRouter, usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
    const t = useTranslations("Auth");
    const [submitted, setSubmitted] = useState(false);

    const router = useRouter();
    const pathname = usePathname();
    const locale = pathname.split("/")[1] ?? "fr";

    // ✅ Schema DANS le composant
    const schema = z.object({
        password: z
            .string()
            .regex(
                /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                t("password_strength_error")
            ),
        confirmPassword: z.string()
    }).refine(
        (data) => data.password === data.confirmPassword,
        {
            message: t("password_match_error"),
            path: ["confirmPassword"]
        }
    );
    type FormData = z.infer<typeof schema>;

    const form = useForm<FormData>({
        resolver: zodResolver(schema)
    });

    const onSubmit = (data: FormData) => {
        console.log("Reset request:", data);
        setSubmitted(true);
    };

    return (
        <>
            <button
                type="button"
                onClick={() => router.push(`/${locale}/login`)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition"
            >
                <ArrowLeft size={16} />
                {t("back_to_login")}
            </button>

            <div className="space-y-3">
                <h1 className="text-4xl font-semibold text-gray-800">
                    {t("forgot_title")}
                </h1>
                <p className="text-gray-500">
                    {t("forgot_subtitle")}
                </p>
            </div>

            {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-700">
                    📩 {t("reset_email_sent")}
                </div>
            ) : (
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                >
                    <div>
                        <label className="text-sm font-medium text-gray-700">
                            {t("email")}
                        </label>

                        <div className="relative mt-2">
                            <Input
                                placeholder={t("identifier_placeholder")}
                                {...form.register("email")}
                                className="h-11 pr-40"
                            />
                            <span className="absolute right-3 top-3 text-sm text-gray-400">
                                @pfoafrica-senegal.com
                            </span>
                        </div>

                        {form.formState.errors.email && (
                            <p className="text-sm text-red-500 mt-1">
                                {form.formState.errors.email.message}
                            </p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        className="w-full h-11 text-base bg-primary hover:opacity-90 transition"
                    >
                        {t("send_reset_link")}
                    </Button>
                </form>
            )}
        </>
    );
}