"use client"

import { useEffect, useRef, useState } from "react"
import QRCode from "qrcode"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { cn } from "@/lib/utils"

interface CustomQRCodeProps {
  url: string
  size?: number
  className?: string
  downloadable?: boolean
  siteUrl?: string
}

export function CustomQRCode({
  url,
  size = 180,
  className,
  downloadable = true,
  siteUrl = "p3o.ir",
}: CustomQRCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(true)

  useEffect(() => {
    if (!url) return

    const generateQR = async () => {
      setIsGenerating(true)
      try {
        if (!canvasRef.current) return

        // Generate QR code on canvas with more attractive settings
        await QRCode.toCanvas(canvasRef.current, url, {
          width: size,
          margin: 2,
          color: {
            dark: "#000000",
            light: "#ffffff",
          },
          errorCorrectionLevel: "H", // Higher error correction for better design
        })

        // Get canvas context for customization
        const ctx = canvasRef.current.getContext("2d")
        if (!ctx) return

        // Round the corners
        roundedCanvas(ctx, 0, 0, size, size, 12)

        // Create a downloadable version with purple border if needed
        if (downloadable) {
          const downloadCanvas = document.createElement("canvas")
          downloadCanvas.width = size + 40 // Add space for border and logo
          downloadCanvas.height = size + 60 // Add extra space for site URL
          const dCtx = downloadCanvas.getContext("2d")

          if (dCtx) {
            // Draw purple border
            dCtx.fillStyle = "#7c3aed" // Purple color
            dCtx.fillRect(0, 0, downloadCanvas.width, downloadCanvas.height)

            // Draw white background
            dCtx.fillStyle = "#ffffff"
            dCtx.fillRect(10, 10, size + 20, size + 40)

            // Draw QR code
            dCtx.drawImage(canvasRef.current, 20, 20, size, size)

            // Add site URL text at bottom
            dCtx.fillStyle = "#7c3aed"
            dCtx.font = `bold ${size * 0.08}px sans-serif`
            dCtx.textAlign = "center"
            dCtx.textBaseline = "middle"
            dCtx.fillText(siteUrl, downloadCanvas.width / 2, size + 40)

            // Save as data URL for download
            setQrDataUrl(downloadCanvas.toDataURL("image/png"))
          }
        } else {
          // For display only, use the canvas as is
          setQrDataUrl(canvasRef.current.toDataURL("image/png"))
        }
      } catch (error) {
        console.error("Error generating QR code:", error)
      } finally {
        setIsGenerating(false)
      }
    }

    generateQR()
  }, [url, size, downloadable, siteUrl])

  // Function to round canvas corners
  const roundedCanvas = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
  ) => {
    ctx.save()
    ctx.beginPath()
    ctx.moveTo(x + radius, y)
    ctx.lineTo(x + width - radius, y)
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
    ctx.lineTo(x + width, y + height - radius)
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
    ctx.lineTo(x + radius, y + height)
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
    ctx.lineTo(x, y + radius)
    ctx.quadraticCurveTo(x, y, x + radius, y)
    ctx.closePath()
    ctx.clip()
  }

  const handleDownload = () => {
    if (!qrDataUrl) return

    const link = document.createElement("a")
    link.href = qrDataUrl
    link.download = `p3o-qrcode-${new Date().getTime()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="relative bg-white p-2 rounded-lg shadow-sm">
        <canvas
          ref={canvasRef}
          width={size}
          height={size}
          className={cn("rounded-lg", isGenerating ? "opacity-50" : "opacity-100")}
        />
        {isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>
      {downloadable && (
        <Button
          variant="outline"
          size="sm"
          className="mt-2 w-full flex items-center gap-1"
          onClick={handleDownload}
          disabled={isGenerating || !qrDataUrl}
        >
          <Download className="h-4 w-4" />
          <span>دانلود</span>
        </Button>
      )}
    </div>
  )
}
