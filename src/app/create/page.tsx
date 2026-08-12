import QRGenerator from "@/components/qr/QRGenerator";
import Link from "next/link";
import { ArrowLeft, QrCode } from "lucide-react";

export const metadata = {
  title: "Create QR Code | GenQR-Card",
  description: "បង្កើត QR Code ផ្ទាល់ខ្លួនរបស់អ្នកជាមួយ GenQR-Card",
};

export default function CreatePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50/50">
      <header className="w-full border-b border-border bg-background sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors p-2 -ml-2 rounded-full hover:bg-muted">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-primary" />
              <span className="font-semibold font-khmer hidden sm:inline-block">បង្កើត QR Code ថ្មី</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <QRGenerator />
      </main>
    </div>
  );
}
