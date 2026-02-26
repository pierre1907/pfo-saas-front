import createMiddleware from "next-intl/middleware";

export default createMiddleware({
    locales: ["fr", "en", "wo"],
    defaultLocale: "fr"
});

export const config = {
    matcher: ["/((?!_next|.*\\..*).*)"]
};