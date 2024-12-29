import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import "../globals.css";
import HeaderAdmin from "@/components/header-admin";
import { Toaster } from "react-hot-toast";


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
        <Toaster position="top-right" />
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <HeaderAdmin />

            {children}

          </SidebarInset>
        </SidebarProvider>
      </body>
    </html >
  );
}