import { IdCard, MapPin, Mail, Phone, ExternalLink } from "lucide-react";

export default function PublicProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Cover Image */}
      <div className="w-full h-48 md:h-64 bg-gradient-to-r from-blue-500 to-indigo-600 relative" />
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 -mt-20 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          
          {/* Header & Avatar */}
          <div className="p-6 text-center">
            <div className="w-32 h-32 bg-white rounded-full p-1 mx-auto -mt-20 border-4 border-white shadow-md relative">
              <div className="w-full h-full bg-gray-200 rounded-full overflow-hidden flex items-center justify-center">
                <span className="text-4xl">R</span>
              </div>
            </div>
            <h1 className="text-2xl font-bold mt-4 font-khmer">Rotana Nob</h1>
            <p className="text-gray-500 font-medium">Software Developer</p>
            <div className="flex items-center justify-center gap-1 mt-2 text-sm text-gray-500">
              <MapPin className="h-4 w-4" />
              <span>Phnom Penh, Cambodia</span>
            </div>
            <p className="mt-4 text-gray-600 leading-relaxed max-w-md mx-auto text-sm font-khmer">
              សួស្តី! ខ្ញុំជាអ្នកអភិវឌ្ឍន៍កម្មវិធីកុំព្យូទ័រ ដែលចូលចិត្តបង្កើតនូវផលិតផលថ្មីៗដែលមានអត្ថប្រយោជន៍។
            </p>
          </div>

          <div className="h-px bg-gray-100 w-full" />

          {/* Quick Actions */}
          <div className="p-6 grid grid-cols-2 gap-4">
            <a href="tel:+85512345678" className="flex items-center justify-center gap-2 py-3 bg-blue-50 text-blue-600 rounded-xl font-medium hover:bg-blue-100 transition-colors">
              <Phone className="h-4 w-4" />
              Call
            </a>
            <a href="mailto:hello@example.com" className="flex items-center justify-center gap-2 py-3 bg-gray-50 text-gray-700 rounded-xl font-medium hover:bg-gray-100 transition-colors">
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>

          <div className="h-px bg-gray-100 w-full" />

          {/* Links */}
          <div className="p-6 space-y-3">
            <h3 className="font-bold font-khmer mb-4 text-gray-800">តំណភ្ជាប់ (Links)</h3>
            
            <a href="#" className="flex items-center p-4 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-shadow group">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-4">
                <ExternalLink className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800">Personal Website</h4>
                <p className="text-sm text-gray-500">rotananob.com</p>
              </div>
              <div className="text-gray-300 group-hover:text-blue-500 transition-colors">
                <ExternalLink className="h-5 w-5" />
              </div>
            </a>

            <a href="#" className="flex items-center p-4 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-shadow group">
              <div className="w-10 h-10 bg-gray-100 text-gray-700 rounded-lg flex items-center justify-center mr-4">
                <ExternalLink className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800">GitHub Profile</h4>
                <p className="text-sm text-gray-500">@Rotananob</p>
              </div>
              <div className="text-gray-300 group-hover:text-gray-500 transition-colors">
                <ExternalLink className="h-5 w-5" />
              </div>
            </a>
          </div>
          
          {/* Save Contact Footer */}
          <div className="p-6 bg-gray-50 text-center">
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl font-medium font-khmer hover:bg-primary/90 transition-colors shadow-sm">
              <IdCard className="h-5 w-5" />
              រក្សាទុកទំនាក់ទំនង (Save Contact)
            </button>
          </div>

        </div>
      </div>
      
      {/* Footer Branding */}
      <div className="text-center mt-8 pb-4">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600 font-medium">
          Powered by
          <span className="flex items-center gap-1 font-bold">
            <QrCode className="h-4 w-4" /> GenQR-Card
          </span>
        </a>
      </div>
    </div>
  );
}
