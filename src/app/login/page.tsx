"use client";

import { useState } from "react";
import Link from "next/link";
import { QrCode, Mail, Lock } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Implement Firebase Auth
    setTimeout(() => {
      setLoading(false);
      window.location.href = "/dashboard";
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50/50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <QrCode className="h-6 w-6 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold font-khmer">ចូលគណនី</CardTitle>
          <CardDescription className="font-khmer">
            បញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់របស់អ្នកដើម្បីចូល
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                <Input className="pl-10" placeholder="name@example.com" type="email" required />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Password</label>
                <Link href="#" className="text-sm text-primary hover:underline">
                  ភ្លេចពាក្យសម្ងាត់?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                <Input className="pl-10" type="password" required />
              </div>
            </div>
            <Button className="w-full font-khmer text-base h-11" type="submit" disabled={loading}>
              {loading ? "កំពុងដំណើរការ..." : "ចូលគណនី"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <div className="text-sm text-muted-foreground">
            មិនទាន់មានគណនីមែនទេ?{" "}
            <Link href="/signup" className="text-primary hover:underline font-medium">
              បង្កើតគណនីថ្មី
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
