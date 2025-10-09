#!/usr/bin/env python3
"""
Simple HTTP server to serve MinIO-style assets on port 9000
This is a development workaround when MinIO/Docker is not available
"""

import http.server
import socketserver
import os
from pathlib import Path

PORT = 9000
ASSETS_DIR = Path(__file__).parent / "dev_assets" / "fibona-assets"

# Create assets directory if it doesn't exist
ASSETS_DIR.mkdir(parents=True, exist_ok=True)

# Minimal valid JPEG (1x1 pixel, black)
TINY_JPEG = bytes([
    0xFF, 0xD8, 0xFF, 0xE0, 0x00, 0x10, 0x4A, 0x46, 0x49, 0x46, 0x00, 0x01,
    0x01, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00, 0x00, 0xFF, 0xDB, 0x00, 0x43,
    0x00, 0x08, 0x06, 0x06, 0x07, 0x06, 0x05, 0x08, 0x07, 0x07, 0x07, 0x09,
    0x09, 0x08, 0x0A, 0x0C, 0x14, 0x0D, 0x0C, 0x0B, 0x0B, 0x0C, 0x19, 0x12,
    0x13, 0x0F, 0x14, 0x1D, 0x1A, 0x1F, 0x1E, 0x1D, 0x1A, 0x1C, 0x1C, 0x20,
    0x24, 0x2E, 0x27, 0x20, 0x22, 0x2C, 0x23, 0x1C, 0x1C, 0x28, 0x37, 0x29,
    0x2C, 0x30, 0x31, 0x34, 0x34, 0x34, 0x1F, 0x27, 0x39, 0x3D, 0x38, 0x32,
    0x3C, 0x2E, 0x33, 0x34, 0x32, 0xFF, 0xC0, 0x00, 0x11, 0x08, 0x00, 0x01,
    0x00, 0x01, 0x03, 0x01, 0x22, 0x00, 0x02, 0x11, 0x01, 0x03, 0x11, 0x01,
    0xFF, 0xC4, 0x00, 0x15, 0x00, 0x01, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x08, 0xFF,
    0xC4, 0x00, 0x14, 0x10, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xFF, 0xDA, 0x00,
    0x0C, 0x03, 0x01, 0x00, 0x02, 0x11, 0x03, 0x11, 0x00, 0x3F, 0x00, 0xB2,
    0xC0, 0x07, 0xFF, 0xD9
])

# Minimal valid WebP (1x1 pixel)
TINY_WEBP = bytes([
    0x52, 0x49, 0x46, 0x46, 0x1A, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
    0x56, 0x50, 0x38, 0x20, 0x0E, 0x00, 0x00, 0x00, 0x30, 0x01, 0x00, 0x9D,
    0x01, 0x2A, 0x01, 0x00, 0x01, 0x00, 0x11, 0x00, 0x73, 0x34, 0xC8, 0x00,
    0x01, 0x00, 0x00, 0x47
])

placeholder_files = {
    "hero-marine-services.jpg": TINY_JPEG,
    "usecase-gallery-1.jpg": TINY_JPEG,
    "usecase-gallery-2.jpg": TINY_JPEG,
    "hero-marine-services-320.webp": TINY_WEBP,
    "hero-marine-services-960.webp": TINY_WEBP,
    "hero-marine-services-1600.webp": TINY_WEBP,
    "usecase-gallery-1-320.webp": TINY_WEBP,
    "usecase-gallery-1-960.webp": TINY_WEBP,
    "usecase-gallery-1-1600.webp": TINY_WEBP,
    "usecase-gallery-2-320.webp": TINY_WEBP,
    "usecase-gallery-2-960.webp": TINY_WEBP,
    "usecase-gallery-2-1600.webp": TINY_WEBP,
}

# Create placeholder files
for filename, content in placeholder_files.items():
    filepath = ASSETS_DIR / filename
    if not filepath.exists():
        filepath.write_bytes(content)
        print(f"✅ Created: {filename}")

class CORSRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ASSETS_DIR.parent), **kwargs)
    
    def end_headers(self):
        # Add CORS headers
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Cache-Control', 'public, max-age=3600')
        super().end_headers()
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()
    
    def log_message(self, format, *args):
        # Suppress request logs
        pass

if __name__ == "__main__":
    os.chdir(ASSETS_DIR.parent)
    
    print("╔════════════════════════════════════════════════════════╗")
    print(f"║     🖼️  Asset Server Running on Port {PORT}           ║")
    print("╚════════════════════════════════════════════════════════╝")
    print("")
    print(f"📁 Serving: {ASSETS_DIR}")
    print(f"🌐 URL: http://localhost:{PORT}/fibona-assets/")
    print(f"📊 Files: {len(list(ASSETS_DIR.glob('*')))}")
    print("")
    print("ℹ️  Development workaround for MinIO/Docker")
    print("   For production: use proper MinIO or S3")
    print("")
    print("Press Ctrl+C to stop...")
    print("")
    
    with socketserver.TCPServer(("", PORT), CORSRequestHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n✅ Asset server stopped.")
