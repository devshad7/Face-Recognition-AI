"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, Camera, RefreshCw, CheckCircle2, Lock, ScanLine } from "lucide-react"
import { cn } from "@/lib/utils"

export function ScannerInterface() {
  const [isScanning, setIsScanning] = useState(false)
  const [scanComplete, setScanComplete] = useState(false)
  const [activeTab, setActiveTab] = useState<"preview" | "json">("preview")
  const [progress, setProgress] = useState(0)

  const startScan = () => {
    setIsScanning(true)
    setScanComplete(false)
    setProgress(0)

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsScanning(false)
          setScanComplete(true)
          return 100
        }
        return prev + 2
      })
    }, 50)
  }

  return (
    <section className="w-full max-w-6xl px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel: Controls */}
        <div className="lg:col-span-1 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">Live Demo</h3>
            <p className="text-sm text-muted-foreground">Try the detection engine right in your browser.</p>
          </div>

          <Card className="p-6 bg-card border-border backdrop-blur-sm">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Input Source
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="justify-start bg-transparent">
                    <Camera className="mr-2 h-4 w-4" /> Webcam
                  </Button>
                  <Button variant="outline" className="justify-start bg-transparent">
                    <Upload className="mr-2 h-4 w-4" /> Upload
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Detection Mode
                </label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                    <span className="text-sm text-foreground">Face Detection</span>
                    <div className="h-4 w-4 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center">
                      <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                    <span className="text-sm text-foreground">Landmarks</span>
                    <div className="h-4 w-8 rounded-full bg-muted border border-border relative cursor-pointer">
                      <div className="absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-muted-foreground"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                    <span className="text-sm text-foreground">Liveness Check</span>
                    <div className="h-4 w-8 rounded-full bg-primary/20 border border-primary/50 relative cursor-pointer">
                      <div className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-primary"></div>
                    </div>
                  </div>
                </div>
              </div>

              <Button className="w-full mt-4" onClick={startScan} disabled={isScanning}>
                {isScanning ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Processing...
                  </>
                ) : (
                  <>
                    <ScanLine className="mr-2 h-4 w-4" /> Run Analysis
                  </>
                )}
              </Button>
            </div>
          </Card>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Lock className="h-3 w-3" />
            <span>Images are processed locally and never stored.</span>
          </div>
        </div>

        {/* Right Panel: Visualization */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-black overflow-hidden h-[500px] flex flex-col shadow-lg">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-zinc-900/50">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                </div>
                <div className="h-4 w-[1px] bg-white/10 mx-2"></div>
                <span className="text-xs font-mono text-zinc-400">analysis_v2.0.1.ts</span>
              </div>
              <div className="flex gap-1 bg-zinc-800/50 p-0.5 rounded-lg">
                <button
                  onClick={() => setActiveTab("preview")}
                  className={cn(
                    "px-3 py-1 text-xs font-medium rounded-md transition-all",
                    activeTab === "preview" ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-400 hover:text-zinc-300",
                  )}
                >
                  Preview
                </button>
                <button
                  onClick={() => setActiveTab("json")}
                  className={cn(
                    "px-3 py-1 text-xs font-medium rounded-md transition-all",
                    activeTab === "json" ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-400 hover:text-zinc-300",
                  )}
                >
                  JSON
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="relative flex-1 bg-zinc-950/50 flex items-center justify-center overflow-hidden group">
              {activeTab === "preview" ? (
                <>
                  {/* Grid Background */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>

                  {/* Placeholder Image / Scan Target */}
                  <div className="relative w-[320px] h-[320px] rounded-full border-2 border-white/10 overflow-hidden shadow-2xl">
                    <img
                      src="/diverse-person-portrait.png"
                      alt="Face Scan Target"
                      className="w-full h-full object-cover opacity-80 grayscale group-hover:grayscale-0 transition-all duration-700"
                    />

                    {/* Scanning Overlay */}
                    {(isScanning || scanComplete) && (
                      <div className="absolute inset-0 z-10">
                        {/* Face Box */}
                        <div
                          className={cn(
                            "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-64 border-2 rounded-xl transition-all duration-500",
                            scanComplete
                              ? "border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]"
                              : "border-blue-500/50",
                          )}
                        >
                          {/* Corner Markers */}
                          <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-white"></div>
                          <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-white"></div>
                          <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-white"></div>
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-white"></div>

                          {/* Scan Line */}
                          {isScanning && (
                            <div className="absolute left-0 right-0 h-0.5 bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)] animate-scan"></div>
                          )}

                          {/* Data Points */}
                          {scanComplete && (
                            <>
                              <div className="absolute top-1/3 left-1/3 w-1 h-1 bg-green-400 rounded-full shadow-[0_0_5px_rgba(74,222,128,1)]"></div>
                              <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-green-400 rounded-full shadow-[0_0_5px_rgba(74,222,128,1)]"></div>
                              <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-green-400 rounded-full shadow-[0_0_5px_rgba(74,222,128,1)]"></div>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Results Overlay */}
                  {scanComplete && (
                    <div className="absolute bottom-6 left-6 right-6 bg-zinc-900/90 backdrop-blur-md border border-white/10 rounded-lg p-4 flex items-center justify-between animate-in slide-in-from-bottom-4 fade-in duration-500">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30">
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-white">Identity Verified</h4>
                          <p className="text-xs text-zinc-400">Confidence: 99.8%</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-mono text-zinc-500">ID: 8f92-a1b3</div>
                        <div className="text-xs text-zinc-400">Liveness: Passed</div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full h-full p-6 overflow-auto font-mono text-xs">
                  <pre className="text-zinc-300">
                    {`{
  "status": "success",
  "timestamp": "${new Date().toISOString()}",
  "detection": {
    "face_id": "usr_8f92a1b3",
    "confidence": 0.9984,
    "bounding_box": {
      "x": 245,
      "y": 180,
      "width": 180,
      "height": 240
    },
    "attributes": {
      "age_range": [24, 29],
      "gender": "female",
      "emotion": {
        "primary": "neutral",
        "score": 0.85
      },
      "liveness": {
        "passed": true,
        "score": 0.992
      }
    }
  },
  "processing_time_ms": 42
}`}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
