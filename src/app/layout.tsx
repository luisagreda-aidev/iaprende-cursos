
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { ThemeProvider } from 'next-themes';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
// Removed AuthProvider import

export const metadata: Metadata = {
  title: 'IAprende - Tu Tutor AI',
  description: 'Aprende IA y Machine Learning en Español con un Tutor AI',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The structure MUST be <html><body ...>{/* Content */}</body></html>
  // No comments, whitespace, or other elements are allowed directly inside <html> before <body>.
  // Next.js handles the <head> automatically.
  return (
    <html lang="es" suppressHydrationWarning>
      {/* IMPORTANT: No whitespace, comments, or other elements allowed between <html> and <body> */}
      <body className={`${GeistSans.variable} font-sans antialiased`}>
        {/* Floating shapes container - Placed early in body for background effect */}
        <div className="floating-shapes" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        {/* Providers wrap the main content inside the body */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Removed AuthProvider wrapper */}
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
