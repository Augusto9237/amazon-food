import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import "../globals.css";
import HeaderAdmin from "@/components/header-admin";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/providers/session-provider";


export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="pt-br">
      <body
        className={`antialiased`}
      >
        <AuthProvider>
          <Toaster position="top-right" />
          <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
              <HeaderAdmin />
              {children}
            </SidebarInset>
          </SidebarProvider>
        </AuthProvider>
      </body>
    </html >
  );
}