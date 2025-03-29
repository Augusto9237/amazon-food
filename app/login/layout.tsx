import { Toaster } from "react-hot-toast";
import "../globals.css";
import { AuthProvider } from "@/providers/session-provider";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export const metadata = {
  title: 'Amazon Food - Login',
  description: 'Acesso restrito apenas para colaboradores',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  const authsession = await auth();

  if (!authsession?.user) {
    redirect('/login');
  }

  if (authsession?.user?.role) {
    if (authsession.user.role === 'admin') {
      redirect('/admin');
    }
    if (authsession.user.role === 'attendant') {
      redirect('/attendant');
    }
  }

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
