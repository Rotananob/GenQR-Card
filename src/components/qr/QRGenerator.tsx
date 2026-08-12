"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link2, Type, Phone, Mail, MessageSquare, Wifi, Download } from "lucide-react";
import { cn } from "@/lib/utils";

const QR_TYPES = [
  { id: "url", icon: Link2, label: "URL" },
  { id: "text", icon: Type, label: "Text" },
  { id: "phone", icon: Phone, label: "Phone" },
  { id: "email", icon: Mail, label: "Email" },
  { id: "sms", icon: MessageSquare, label: "SMS" },
  { id: "wifi", icon: Wifi, label: "Wi-Fi" },
];

export default function QRGenerator() {
  const [activeType, setActiveType] = useState("url");
  const [qrData, setQrData] = useState("https://genqr-card.com");
  
  // URL States
  const [url, setUrl] = useState("https://");
  
  // Text States
  const [text, setText] = useState("");

  const handleTypeChange = (type: string) => {
    setActiveType(type);
    // Reset data based on type if needed
    if (type === "url") setQrData(url);
    else if (type === "text") setQrData(text || "GenQR-Card");
    else setQrData("https://genqr-card.com"); // fallback
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUrl(e.target.value);
    setQrData(e.target.value);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    setQrData(e.target.value);
  };

  const handleDownload = () => {
    const svg = document.getElementById("qr-preview");
    if (!svg) return;
    
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = "genqr-card.png";
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    };
    
    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl mx-auto mt-8">
      
      {/* Configuration Section */}
      <div className="flex-1 space-y-6">
        {/* Type Selector */}
        <Card>
          <CardHeader>
            <CardTitle className="font-khmer">ជ្រើសរើសប្រភេទ QR</CardTitle>
            <CardDescription className="font-khmer">ជ្រើសរើសប្រភេទនៃទិន្នន័យដែលអ្នកចង់បង្កើត QR Code</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
              {QR_TYPES.map((type) => (
                <button
                  key={type.id}
                  onClick={() => handleTypeChange(type.id)}
                  className={cn(
                    "flex flex-col items-center justify-center p-3 rounded-lg border transition-all hover:bg-primary/5",
                    activeType === type.id ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground/70"
                  )}
                >
                  <type.icon className="h-6 w-6 mb-2" />
                  <span className="text-xs font-medium">{type.label}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Input Form based on Type */}
        <Card>
          <CardHeader>
            <CardTitle className="font-khmer">បញ្ចូលទិន្នន័យ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeType === "url" && (
              <div className="space-y-2">
                <label className="text-sm font-medium font-khmer">តំណភ្ជាប់ URL</label>
                <Input 
                  placeholder="https://example.com" 
                  value={url}
                  onChange={handleUrlChange}
                />
              </div>
            )}
            
            {activeType === "text" && (
              <div className="space-y-2">
                <label className="text-sm font-medium font-khmer">អត្ថបទ</label>
                <Input 
                  placeholder="បញ្ចូលអត្ថបទរបស់អ្នកទីនេះ..." 
                  value={text}
                  onChange={handleTextChange}
                />
              </div>
            )}
            
            {/* Add other types as needed */}
            {["phone", "email", "sms", "wifi"].includes(activeType) && (
              <div className="p-4 bg-muted/50 rounded-lg text-sm text-muted-foreground font-khmer">
                មុខងារនេះកំពុងអភិវឌ្ឍន៍បន្ត។ សូមប្រើប្រាស់ URL ឬ Text ជាបណ្តោះអាសន្ន។
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Preview Section */}
      <div className="w-full lg:w-[400px] shrink-0">
        <Card className="sticky top-24">
          <CardHeader className="text-center pb-2">
            <CardTitle className="font-khmer">មើលជាមុន</CardTitle>
            <CardDescription className="font-khmer">លទ្ធផល QR Code របស់អ្នក</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center pt-4">
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mb-6">
              <QRCodeSVG 
                id="qr-preview"
                value={qrData || "https://genqr-card.com"} 
                size={220}
                level="M"
                includeMargin={true}
              />
            </div>
            
            <Button onClick={handleDownload} className="w-full font-khmer gap-2" size="lg">
              <Download className="h-4 w-4" />
              ទាញយក PNG
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
