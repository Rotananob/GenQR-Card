import { MapPin, Phone, Mail, Globe, Briefcase, Share2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PublicBusinessCardPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl overflow-hidden shadow-2xl relative">
        
        {/* Abstract Background Design */}
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-br from-indigo-900 via-blue-800 to-primary" />
        <div className="absolute top-10 left-10 w-24 h-24 bg-white/10 rounded-full blur-xl" />
        <div className="absolute top-20 right-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />

        <div className="relative pt-12 px-6 pb-8">
          {/* Logo / Avatar */}
          <div className="flex justify-between items-start mb-6">
            <div className="w-24 h-24 bg-white rounded-2xl shadow-lg border-4 border-white overflow-hidden flex items-center justify-center relative z-10">
              <span className="text-4xl font-bold text-primary">R</span>
            </div>
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
              <QrCodeIcon className="text-white h-6 w-6" />
            </div>
          </div>

          {/* User Info */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 font-khmer">Rotana Nob</h1>
            <p className="text-lg text-primary font-medium flex items-center gap-2 mt-1">
              <Briefcase className="h-4 w-4" /> Founder & CEO
            </p>
            <p className="text-gray-500 font-medium mt-1">GenQR-Card Tech</p>
          </div>

          {/* Contact Details */}
          <div className="space-y-4 mb-8">
            <a href="tel:+85512345678" className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors group">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-blue-600 group-hover:scale-110 transition-transform">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Mobile</p>
                <p className="text-gray-900 font-semibold">+855 12 345 678</p>
              </div>
            </a>
            
            <a href="mailto:hello@genqr-card.com" className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors group">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-rose-500 group-hover:scale-110 transition-transform">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Email</p>
                <p className="text-gray-900 font-semibold">hello@genqr-card.com</p>
              </div>
            </a>

            <a href="https://genqr-card.com" className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors group">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-emerald-500 group-hover:scale-110 transition-transform">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Website</p>
                <p className="text-gray-900 font-semibold">genqr-card.com</p>
              </div>
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button className="flex-1 rounded-xl h-12 font-khmer gap-2 bg-gray-900 hover:bg-gray-800 shadow-lg text-white">
              <Download className="h-4 w-4" />
              Save Contact
            </Button>
            <Button variant="outline" className="w-12 h-12 rounded-xl p-0 flex items-center justify-center shadow-sm border-gray-200">
              <Share2 className="h-5 w-5 text-gray-700" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function QrCodeIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="5" height="5" x="3" y="3" rx="1"/>
      <rect width="5" height="5" x="16" y="3" rx="1"/>
      <rect width="5" height="5" x="3" y="16" rx="1"/>
      <path d="M21 16h-3a2 2 0 0 0-2 2v3"/>
      <path d="M21 21v.01"/>
      <path d="M12 7v3a2 2 0 0 1-2 2H7"/>
      <path d="M3 12h.01"/>
      <path d="M12 3h.01"/>
      <path d="M12 16v.01"/>
      <path d="M16 12h1"/>
      <path d="M21 12v.01"/>
      <path d="M12 21v-1"/>
    </svg>
  );
}
