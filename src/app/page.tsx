import Link from "next/link";
import { QrCode, IdCard, Users, ArrowRight, ShieldCheck, Zap, Share2 } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center">
      {/* Header */}
      <header className="w-full border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <QrCode className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold font-khmer">GenQR-Card</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
            <Link href="/create" className="text-sm font-medium hover:text-primary transition-colors">Create QR</Link>
            <Link href="/templates" className="text-sm font-medium hover:text-primary transition-colors">Templates</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
              Login
            </Link>
            <Link href="/signup" className="text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-full hover:bg-primary/90 transition-colors shadow-sm">
              Sign up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 flex flex-col items-center text-center px-4 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          QR មួយ — អត្តសញ្ញាណឌីជីថលរបស់អ្នក
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold font-khmer max-w-4xl tracking-tight leading-tight mb-6">
          បង្កើត QR Code និងកាតឌីជីថល<br className="hidden md:block" />របស់អ្នកក្នុងកន្លែងតែមួយ
        </h1>
        
        <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mb-10 font-khmer leading-relaxed">
          បង្កើត Profile, Contact Card, Business Card, Social Links និង QR Code ដែលអាចចែករំលែកបានយ៉ាងងាយស្រួល។
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link href="/create" className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-medium hover:bg-primary/90 transition-transform hover:scale-105 active:scale-95 shadow-md">
            បង្កើត QR Code ឥឡូវនេះ
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/about" className="flex items-center gap-2 bg-card text-card-foreground border border-border px-8 py-3.5 rounded-full font-medium hover:bg-foreground/5 transition-colors">
            មើលរបៀបដំណើរការ
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-20 bg-card border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-khmer mb-4">អ្វីគ្រប់យ៉ាងដែលអ្នកត្រូវការ</h2>
            <p className="text-foreground/70 max-w-xl mx-auto">
              វេទិកាតែមួយសម្រាប់គ្រប់គ្រងអត្តសញ្ញាណឌីជីថលរបស់អ្នក និងចែករំលែកវាទៅកាន់ពិភពលោក។
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-background border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                <QrCode className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-khmer">Dynamic QR Code</h3>
              <p className="text-foreground/70 font-khmer leading-relaxed">
                ផ្លាស់ប្តូរទិន្នន័យគ្រប់ពេលដោយមិនចាំបាច់បោះពុម្ព QR Code ថ្មី។
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-background border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                <IdCard className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-khmer">Digital Business Card</h3>
              <p className="text-foreground/70 font-khmer leading-relaxed">
                កាតអាជីវកម្មឌីជីថលដ៏ស្រស់ស្អាត ដែលអាចចែករំលែកបានយ៉ាងងាយ។
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-background border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                <Share2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-khmer">Link Pages</h3>
              <p className="text-foreground/70 font-khmer leading-relaxed">
                ប្រមូលផ្តុំ Social Links ទាំងអស់របស់អ្នកក្នុងទំព័រតែមួយ។
              </p>
            </div>
            
            {/* Feature 4 */}
            <div className="p-6 rounded-2xl bg-background border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-khmer">Digital Profile</h3>
              <p className="text-foreground/70 font-khmer leading-relaxed">
                បង្កើតប្រវត្តិរូបផ្ទាល់ខ្លួន ដើម្បីបង្ហាញពីស្នាដៃ និងបទពិសោធន៍។
              </p>
            </div>
            
            {/* Feature 5 */}
            <div className="p-6 rounded-2xl bg-background border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-khmer">សុវត្ថិភាពខ្ពស់</h3>
              <p className="text-foreground/70 font-khmer leading-relaxed">
                ទិន្នន័យរបស់អ្នកត្រូវបានការពារយ៉ាងមានសុវត្ថិភាពដោយ Firebase។
              </p>
            </div>
            
            {/* Feature 6 */}
            <div className="p-6 rounded-2xl bg-background border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-khmer">លឿន និងងាយស្រួល</h3>
              <p className="text-foreground/70 font-khmer leading-relaxed">
                ដំណើរការលឿន អាចប្រើប្រាស់បានទាំងលើទូរស័ព្ទ និងកុំព្យូទ័រ។
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-border mt-auto">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 opacity-80">
            <QrCode className="h-5 w-5 text-primary" />
            <span className="font-bold">GenQR-Card</span>
          </div>
          <p className="text-sm text-foreground/60 text-center">
            &copy; {new Date().getFullYear()} GenQR-Card. រក្សាសិទ្ធិគ្រប់យ៉ាង។
          </p>
          <div className="flex items-center gap-4 text-sm text-foreground/60">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
