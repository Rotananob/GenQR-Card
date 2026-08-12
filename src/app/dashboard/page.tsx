import Link from "next/link";
import { QrCode, IdCard, Share2, Plus, LayoutDashboard, Settings, UserCircle, LogOut } from "lucide-react";

export const metadata = {
  title: "Dashboard | GenQR-Card",
};

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-gray-50/50">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-background hidden md:flex flex-col">
        <div className="p-4 border-b border-border flex items-center gap-2">
          <QrCode className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg font-khmer">GenQR-Card</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 bg-primary/10 text-primary rounded-md font-medium text-sm">
            <LayoutDashboard className="h-4 w-4" />
            <span>ផ្ទាំងគ្រប់គ្រង</span>
          </Link>
          <Link href="/dashboard/qrcodes" className="flex items-center gap-3 px-3 py-2 hover:bg-muted text-foreground/70 rounded-md font-medium text-sm transition-colors">
            <QrCode className="h-4 w-4" />
            <span>QR Codes របស់ខ្ញុំ</span>
          </Link>
          <Link href="/dashboard/cards" className="flex items-center gap-3 px-3 py-2 hover:bg-muted text-foreground/70 rounded-md font-medium text-sm transition-colors">
            <IdCard className="h-4 w-4" />
            <span>កាតឌីជីថល</span>
          </Link>
          <Link href="/dashboard/links" className="flex items-center gap-3 px-3 py-2 hover:bg-muted text-foreground/70 rounded-md font-medium text-sm transition-colors">
            <Share2 className="h-4 w-4" />
            <span>Link Pages</span>
          </Link>
          <Link href="/dashboard/profile" className="flex items-center gap-3 px-3 py-2 hover:bg-muted text-foreground/70 rounded-md font-medium text-sm transition-colors">
            <UserCircle className="h-4 w-4" />
            <span>ប្រវត្តិរូប</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-border space-y-1">
          <Link href="/settings" className="flex items-center gap-3 px-3 py-2 hover:bg-muted text-foreground/70 rounded-md font-medium text-sm transition-colors">
            <Settings className="h-4 w-4" />
            <span>ការកំណត់</span>
          </Link>
          <button className="flex items-center gap-3 px-3 py-2 hover:bg-red-50 text-red-600 rounded-md font-medium text-sm transition-colors w-full text-left">
            <LogOut className="h-4 w-4" />
            <span>ចាកចេញ</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-border bg-background flex items-center justify-between px-6">
          <h1 className="font-bold font-khmer text-lg">ផ្ទាំងគ្រប់គ្រង</h1>
          <div className="flex items-center gap-4">
            <Link href="/create" className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium text-sm flex items-center gap-2 font-khmer hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              បង្កើតថ្មី
            </Link>
          </div>
        </header>
        
        <div className="flex-1 overflow-auto p-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-background border border-border p-6 rounded-xl shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground font-khmer">QR Code សរុប</p>
                  <h3 className="text-3xl font-bold mt-1">12</h3>
                </div>
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                  <QrCode className="h-5 w-5" />
                </div>
              </div>
            </div>
            <div className="bg-background border border-border p-6 rounded-xl shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground font-khmer">កាតឌីជីថល</p>
                  <h3 className="text-3xl font-bold mt-1">3</h3>
                </div>
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                  <IdCard className="h-5 w-5" />
                </div>
              </div>
            </div>
            <div className="bg-background border border-border p-6 rounded-xl shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground font-khmer">ចំនួនអ្នក Scan សរុប</p>
                  <h3 className="text-3xl font-bold mt-1">1,248</h3>
                </div>
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                  <Share2 className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <h2 className="text-lg font-bold font-khmer mb-4">សកម្មភាពថ្មីៗ</h2>
          <div className="bg-background border border-border rounded-xl shadow-sm overflow-hidden text-center p-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <QrCode className="h-8 w-8 text-muted-foreground/50" />
            </div>
            <h3 className="font-bold font-khmer text-lg mb-2">មិនទាន់មានទិន្នន័យនៅឡើយទេ</h3>
            <p className="text-muted-foreground font-khmer mb-6">បង្កើត QR Code ឬកាតឌីជីថលថ្មីរបស់អ្នកឥឡូវនេះ។</p>
            <Link href="/create" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-medium text-sm font-khmer hover:bg-primary/90">
              <Plus className="h-4 w-4" />
              ចាប់ផ្តើមបង្កើត
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
