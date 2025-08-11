import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { Sidebar } from "@/components/admin/sidebar";

export default async function AdminLayout({ children }: { children: ReactNode }) {

  const cookieStore =await cookies();
  const role = cookieStore.get("role")?.value;

  if (role !== "admin") {
    redirect("/"); // or /login
  }
  return (
    <div className="flex min-h-screen ptb bg-black/90 text-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
     
        <main className="">{children}</main>
      </div>
    </div>
  );
}
