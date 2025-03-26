import { Toaster } from "react-hot-toast";
import "../globals.css";
import { AuthProvider } from "@/providers/session-provider";

export const metadata = {
  title: 'Amazon Food - Login',
  description: 'Acesso restrito apenas para colaboradores',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Toaster position="top-center" />
          {children}
        </AuthProvider>
      </body>
    </html >
  )
}
