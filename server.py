"""MR. VAIDYA Local Server — Serves static files + zero-CORS /api/gemini proxy."""
import http.server
import json
import os
import socketserver
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = 8765


class VaidyaHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        if self.path.split("?")[0] == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return
        super().do_GET()

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_POST(self):
        route = self.path.split("?")[0]
        if route not in ("/api/gemini", "/api/models"):
            self.send_response(404)
            self.end_headers()
            self.wfile.write(b'{"error":"Not found"}')
            return

        length = int(self.headers.get("Content-Length", "0") or 0)
        raw = self.rfile.read(length) if length else b"{}"
        try:
            body = json.loads(raw.decode("utf-8"))
        except Exception:
            self._send_json(400, {"error": "Invalid JSON body"})
            return

        api_key = (body.get("apiKey") or os.environ.get("GEMINI_API_KEY") or "").strip()
        if not api_key:
            self._send_json(400, {"error": "Missing Gemini API key"})
            return

        if route == "/api/models":
            url = "https://generativelanguage.googleapis.com/v1beta/models"
            req = urllib.request.Request(url, headers={"x-goog-api-key": api_key}, method="GET")
            try:
                with urllib.request.urlopen(req, timeout=20) as resp:
                    data = resp.read()
                    self.send_response(resp.status)
                    self.send_header("Content-Type", "application/json")
                    self.end_headers()
                    self.wfile.write(data)
            except urllib.error.HTTPError as e:
                err_body = e.read()
                self.send_response(e.code)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(err_body or json.dumps({"error": str(e)}).encode("utf-8"))
            except Exception as e:
                self._send_json(502, {"error": f"Models proxy error: {e}"})
            return

        model = (body.get("model") or "gemini-2.5-flash").strip().replace("models/", "")
        payload = body.get("payload") or {}

        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode("utf-8"),
            headers={
                "Content-Type": "application/json",
                "x-goog-api-key": api_key,
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                data = resp.read()
                self.send_response(resp.status)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(data)
        except urllib.error.HTTPError as e:
            err_body = e.read()
            self.send_response(e.code)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(err_body or json.dumps({"error": str(e)}).encode("utf-8"))
        except Exception as e:
            self._send_json(502, {"error": f"Proxy connection error: {e}"})

    def _send_json(self, code, obj):
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(obj).encode("utf-8"))


if __name__ == "__main__":
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("127.0.0.1", PORT), VaidyaHandler) as httpd:
        print(f"MR. VAIDYA live at http://127.0.0.1:{PORT} (threaded + /api/gemini proxy)")
        httpd.serve_forever()
