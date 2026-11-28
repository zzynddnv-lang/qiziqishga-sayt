# -*- coding: utf-8 -*-
"""
Application entry point for Render (supports both Python script and Gunicorn WSGI)
"""
import os
import sys
import mimetypes

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# WSGI callable for Gunicorn
def app(environ, start_response):
    path = environ.get('PATH_INFO', '/').lstrip('/')
    if not path or path == '':
        path = 'index.html'
    
    file_path = os.path.join(BASE_DIR, path)
    if os.path.isfile(file_path):
        mime, _ = mimetypes.guess_type(file_path)
        if path.endswith('.js'):
            mime = 'application/javascript; charset=utf-8'
        elif path.endswith('.css'):
            mime = 'text/css; charset=utf-8'
        elif path.endswith('.json'):
            mime = 'application/json; charset=utf-8'
        else:
            mime = mime or 'application/octet-stream'

        try:
            with open(file_path, 'rb') as f:
                content = f.read()
            start_response('200 OK', [
                ('Content-Type', mime),
                ('Content-Length', str(len(content))),
                ('Access-Control-Allow-Origin', '*'),
                ('Cache-Control', 'no-cache')
            ])
            return [content]
        except Exception as e:
            start_response('500 Internal Server Error', [('Content-Type', 'text/plain')])
            return [str(e).encode('utf-8')]
    
    # 404 fallback
    start_response('404 Not Found', [('Content-Type', 'text/plain')])
    return [b'File Not Found']

# If executed directly via `python app.py`
if __name__ == '__main__':
    from server import run
    run()
