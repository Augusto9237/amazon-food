import { Toaster } from "react-hot-toast";
import "../globals.css";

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
        <Toaster position="top-center" />
        {children}</body>
    </html>
  )
}
