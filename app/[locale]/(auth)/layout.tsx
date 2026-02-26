"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import Cookies from "js-cookie";
import Image from "next/image";


const locales = [
    { code: "fr", label: "Français", flag: "/flags/fr.svg" },
    { code: "en", label: "English", flag: "/flags/us.svg" },
    { code: "wo", label: "Wolof", flag: "/flags/sn.svg" }
];


export default function AuthLayout({
    children
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const currentLocale = pathname.split("/")[1] ?? "fr";

    const current = locales.find(l => l.code === currentLocale);

    const handleChangeLocale = (locale: string) => {
        Cookies.set("NEXT_LOCALE", locale, { expires: 365 });

        const segments = pathname.split("/");
        segments[1] = locale;

        router.replace(segments.join("/"), { scroll: false });
        setOpen(false);
    };

    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        locales.forEach(locale => {
            const segments = pathname.split("/");
            segments[1] = locale.code;
            router.prefetch(segments.join("/"));
        });
    }, []);
    
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className="min-h-screen grid lg:grid-cols-[55%_45%] relative">

            {/* LANGUAGE SELECTOR */}
            <div className="absolute top-6 right-8 z-50" ref={dropdownRef}>
                <div className="relative">

                    <button
                        onClick={() => setOpen(!open)}
                        className="flex items-center gap-2 bg-white border px-3 py-2 rounded-full text-sm shadow-sm hover:shadow transition"
                    >
                        <img src={current?.flag} alt="" className="w-4 h-4 rounded-sm" />
                        <span className="font-medium">{current?.code.toUpperCase()}</span>
                        <ChevronDown size={16} />
                    </button>

                    {open && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                            {locales.map((locale) => (
                                <button
                                    key={locale.code}
                                    onClick={() => handleChangeLocale(locale.code)}
                                    className={`w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 transition ${locale.code === currentLocale
                                            ? "bg-gray-50 font-medium"
                                            : ""
                                        }`}
                                >
                                    <Image
                                        src={locale.flag}
                                        alt={locale.label}
                                        width={16}
                                        height={16}
                                        className="rounded-sm"
                                    />
                                    <span>{locale.label}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* LEFT SIDE */}
            <div className="hidden lg:flex flex-col justify-between p-16 bg-gradient-to-br from-[#1E1F4B] via-[#1C225F] to-[#101A38] text-white relative overflow-hidden">

                <div className="text-3xl font-bold tracking-wide">
                    PFO AFRICA
                </div>

                <div className="space-y-8 max-w-lg">
                    <h2 className="text-5xl font-semibold leading-tight">
                        Plateforme SaaS
                    </h2>

                    <p className="text-white/70 text-xl leading-relaxed">
                        Solution digitale sécurisée pour la gestion des services et opérations stratégiques.
                    </p>
                </div>

                <div className="text-sm text-white/40">
                    © 2026 PFO Africa Sénégal
                </div>

                <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px]"></div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex items-center justify-center bg-[#F4F6FA] p-8">

                <div key={currentLocale} className="animate-fade-in w-full max-w-lg bg-white rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.25)] p-12 space-y-10 transition-all">
                    {children}
                </div>
            </div>
        </div>
    );
}