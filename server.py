# -*- coding: utf-8 -*-
"""
CS2 Skin Upgrader Simulator - Production Web Server for Render
"""
import http.server
import socketserver
import os
import sys

# Render assigns a dynamic port via the PORT environment variable
PORT = int(os.environ.get("PORT", 8080))

class RenderHTTPHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        # Serve from current script directory
        super().__init__(*args, directory=os.path.dirname(os.path.abspath(__file__)), **kwargs)

    def end_headers(self):
        # Disable cache for rapid client updates and add security/CORS headers
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

    def guess_type(self, path):
        # Ensure correct MIME types on cloud hosts
        if path.endswith('.js'):
            return 'application/javascript; charset=utf-8'
        if path.endswith('.css'):
            return 'text/css; charset=utf-8'
        if path.endswith('.json'):
            return 'application/json; charset=utf-8'
        if path.endswith('.svg'):
            return 'image/svg+xml'
        return super().guess_type(path)

def run():
    # Bind to 0.0.0.0 so Render's reverse proxy can route traffic
    server_address = ("0.0.0.0", PORT)
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(server_address, RenderHTTPHandler) as httpd:
        print(f"[Render Server] Listening on http://0.0.0.0:{PORT}")
        sys.stdout.flush()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.")

if __name__ == '__main__':
    run()
