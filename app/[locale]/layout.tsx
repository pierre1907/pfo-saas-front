import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { AuthProvider } from "@/features/auth/context/AuthContext";
import ThemeProvider from "@/lib/theme/ThemeProvider";

export default async function LocaleLayout(props: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await props.params;
    const messages = await getMessages({ locale });

    return (
        <NextIntlClientProvider locale={locale} messages={messages}>
            <AuthProvider>
                <ThemeProvider>
                    {props.children}
                </ThemeProvider>
            </AuthProvider>
        </NextIntlClientProvider>
    );
}