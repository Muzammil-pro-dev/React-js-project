import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar"; // Ensure path is correct
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F5F1E9]"> {/* Page-wide cream background */}
        <AuthProvider>
          {/* Navbar yahan hona chahiye taaki har page par dikhe */}
          <Navbar /> 
          
          {/* Main content area */}
          <div className="pt-2"> {/* Space for fixed navbar if needed */}
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}