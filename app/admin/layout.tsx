import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import "../globals.css";
import HeaderAdmin from "@/components/header-admin";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/providers/session-provider";
import { auth } from "@/auth"
import { redirect } from "next/navigation";


export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {

  const session = await auth()

  if (session?.user?.role !== 'admin') {
    return redirect('/login')
  }

  return (
    <html lang="pt-br">
      <body
        className={`antialiased`}
      >
        <AuthProvider>
          <Toaster position="top-right" />
          <SidebarProvider>
            <AppSidebar />
            <SidebarInset className="relative pt-[60px]">
              <HeaderAdmin />
              {children}
            </SidebarInset>
          </SidebarProvider>
        </AuthProvider>
      </body>
    </html >
  );
}