import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path

PORT = 8000

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(Path(__file__).parent), **kwargs)
    
    def end_headers(self):
        # Add CORS headers for local development
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()
    
    def log_message(self, format, *args):
        # Suppress default logging
        pass

def main():
    # Get the directory containing this script
    script_dir = Path(__file__).parent
    
    # Check if required files exist
    required_files = ['index.html', 'data.js', 'style.css', 'script.js']
    missing_files = []
    
    for file in required_files:
        if not (script_dir / file).exists():
            missing_files.append(file)
    
    if missing_files:
        print(f"Error: Missing required files: {', '.join(missing_files)}")
        print(f"Make sure all files are in the same directory as start_server.py")
        print(f"Current directory: {script_dir}")
        sys.exit(1)
    
    # Create server
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"Server starting on port {PORT}")
        print(f"Serving files from: {script_dir}")
        print(f"\nOpen your browser to: http://localhost:{PORT}")
        print("Press Ctrl+C to stop the server\n")
        
        # Try to open browser automatically
        try:
            webbrowser.open(f"http://localhost:{PORT}")
            print("Browser launched automatically")
        except Exception as e:
            print(f"Could not open browser automatically: {e}")
            print("Please open http://localhost:8000 manually")
        
        # Serve forever
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped by user")
        finally:
            httpd.server_close()

if __name__ == "__main__":
    main()