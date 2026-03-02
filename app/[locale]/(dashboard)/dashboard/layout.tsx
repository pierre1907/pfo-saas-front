import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import DashboardLayout from "@/features/dashboard/components/DashboardLayout";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  if (!token) {
    redirect(`/${locale}/login`);
  }

  return (
    <DashboardLayout locale={locale}>
      {children}
    </DashboardLayout>
  );
}