#!/usr/bin/env python3
"""
YouTube Video Downloader Backend
Flask API with yt-dlp integration for downloading YouTube videos
"""

import os
import json
import uuid
import threading
import time
from datetime import datetime, timedelta
from pathlib import Path
from typing import Dict, Any, Optional
from urllib.parse import urlparse, parse_qs

from flask import Flask, request, jsonify, send_file, abort
from flask_cors import CORS
import yt_dlp
from werkzeug.utils import secure_filename

# Configuration
class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'dev-secret-key-change-in-production')
    DOWNLOAD_FOLDER = os.path.join(os.getcwd(), 'downloads')
    MAX_CONTENT_LENGTH = 2 * 1024 * 1024 * 1024  # 2GB max file size
    CLEANUP_INTERVAL = 30 * 60  # 30 minutes
    MAX_CONCURRENT_DOWNLOADS = 5

# Initialize Flask app
app = Flask(__name__)
app.config.from_object(Config)

# Enable CORS for frontend communication
CORS(app, origins=[
    "http://localhost:5173",  # Vite dev server
    "http://localhost:3000",  # Alternative dev server
    "https://your-frontend-domain.vercel.app"  # Production frontend
])

# Ensure download directory exists
os.makedirs(Config.DOWNLOAD_FOLDER, exist_ok=True)

# Global storage for download tasks
download_tasks: Dict[str, Dict[str, Any]] = {}
active_downloads = 0

class YouTubeDownloader:
    """YouTube video downloader using yt-dlp"""
    
    def __init__(self):
        self.base_opts = {
            'format': 'best[height<=1080]',
            'outtmpl': os.path.join(Config.DOWNLOAD_FOLDER, '%(title)s.%(ext)s'),
            'noplaylist': True,
            'extractaudio': False,
            'audioformat': 'mp3',
            'embed_subs': True,
            'writesubtitles': False,
            'quiet': True,
            'no_warnings': True,
        }
    
    def get_video_info(self, url: str) -> Dict[str, Any]:
        """Extract video information without downloading"""
        try:
            opts = {**self.base_opts, 'quiet': True}
            
            with yt_dlp.YoutubeDL(opts) as ydl:
                info = ydl.extract_info(url, download=False)
                
                # Format upload date
                upload_date = info.get('upload_date', '')
                if upload_date and len(upload_date) == 8:
                    # Convert YYYYMMDD to YYYY-MM-DD
                    upload_date = f"{upload_date[:4]}-{upload_date[4:6]}-{upload_date[6:8]}"
                
                # Extract relevant information
                video_info = {
                    'id': info.get('id', ''),
                    'title': info.get('title', 'Unknown Title'),
                    'description': info.get('description', '')[:500] + '...' if info.get('description') else None,
                    'thumbnail': info.get('thumbnail', ''),
                    'duration': info.get('duration', 0),
                    'viewCount': info.get('view_count', 0),
                    'uploadDate': upload_date,
                    'uploader': info.get('uploader', 'Unknown'),
                    'formats': self._extract_formats(info.get('formats', []))
                }
                
                return video_info
                
        except Exception as e:
            raise Exception(f"Failed to extract video info: {str(e)}")
    
    def _extract_formats(self, formats: list) -> list:
        """Extract and organize available formats"""
        format_list = []
        seen_qualities = set()
        
        for fmt in formats:
            if not fmt.get('url'):
                continue
                
            ext = fmt.get('ext', 'unknown')
            height = fmt.get('height')
            vcodec = fmt.get('vcodec', 'none')
            acodec = fmt.get('acodec', 'none')
            
            # Video formats
            if height and vcodec != 'none' and ext in ['mp4', 'webm']:
                quality = f"{height}p"
                if quality not in seen_qualities:
                    format_list.append({
                        'formatId': fmt.get('format_id', ''),
                        'formatNote': fmt.get('format_note', quality),
                        'ext': ext,
                        'quality': quality,
                        'filesize': fmt.get('filesize'),
                        'fps': fmt.get('fps'),
                        'vcodec': vcodec,
                        'acodec': acodec
                    })
                    seen_qualities.add(quality)
            
            # Audio-only format
            elif acodec != 'none' and vcodec == 'none':
                format_list.append({
                    'formatId': fmt.get('format_id', ''),
                    'formatNote': 'audio only',
                    'ext': 'mp3',
                    'quality': 'audio',
                    'filesize': fmt.get('filesize'),
                    'fps': None,
                    'vcodec': None,
                    'acodec': acodec
                })
                break  # Only need one audio format
        
        # Sort by quality (highest first)
        def sort_key(fmt):
            if fmt['quality'] == 'audio':
                return 0
            try:
                return int(fmt['quality'].replace('p', ''))
            except:
                return 0
        
        format_list.sort(key=sort_key, reverse=True)
        return format_list
    
    def download_video(self, url: str, format_type: str = 'mp4', quality: str = '720p') -> Dict[str, Any]:
        """Download video with specified format and quality"""
        global active_downloads
        
        if active_downloads >= Config.MAX_CONCURRENT_DOWNLOADS:
            raise Exception("Too many concurrent downloads. Please try again later.")
        
        task_id = str(uuid.uuid4())
        
        # Initialize task
        download_tasks[task_id] = {
            'taskId': task_id,
            'status': 'pending',
            'progress': 0,
            'filePath': None,
            'errorMessage': None,
            'createdAt': datetime.utcnow().isoformat(),
            'completedAt': None
        }
        
        # Start download in background thread
        thread = threading.Thread(
            target=self._download_worker,
            args=(task_id, url, format_type, quality)
        )
        thread.daemon = True
        thread.start()
        
        return download_tasks[task_id]
    
    def _download_worker(self, task_id: str, url: str, format_type: str, quality: str):
        """Background worker for downloading videos"""
        global active_downloads
        active_downloads += 1
        
        try:
            # Update task status
            download_tasks[task_id]['status'] = 'processing'
            
            # Configure download options
            opts = {**self.base_opts}
            
            if format_type == 'mp3':
                opts.update({
                    'format': 'bestaudio/best',
                    'extractaudio': True,
                    'audioformat': 'mp3',
                    'outtmpl': os.path.join(Config.DOWNLOAD_FOLDER, '%(title)s.%(ext)s'),
                })
            else:
                # Video format
                if quality == '1080p':
                    opts['format'] = 'best[height<=1080]'
                elif quality == '720p':
                    opts['format'] = 'best[height<=720]'
                elif quality == '360p':
                    opts['format'] = 'best[height<=360]'
                else:
                    opts['format'] = 'best'
            
            # Progress hook
            def progress_hook(d):
                if d['status'] == 'downloading':
                    try:
                        if 'total_bytes' in d:
                            progress = (d['downloaded_bytes'] / d['total_bytes']) * 100
                        elif '_percent_str' in d:
                            progress = float(d['_percent_str'].replace('%', ''))
                        else:
                            progress = 50  # Fallback
                        
                        download_tasks[task_id]['progress'] = min(progress, 99)
                    except:
                        pass
                elif d['status'] == 'finished':
                    download_tasks[task_id]['progress'] = 100
                    download_tasks[task_id]['filePath'] = d['filename']
            
            opts['progress_hooks'] = [progress_hook]
            
            # Download the video
            with yt_dlp.YoutubeDL(opts) as ydl:
                ydl.download([url])
            
            # Mark as completed
            download_tasks[task_id].update({
                'status': 'completed',
                'progress': 100,
                'completedAt': datetime.utcnow().isoformat()
            })
            
        except Exception as e:
            download_tasks[task_id].update({
                'status': 'failed',
                'errorMessage': str(e),
                'completedAt': datetime.utcnow().isoformat()
            })
        finally:
            active_downloads -= 1

# Initialize downloader
downloader = YouTubeDownloader()

def validate_youtube_url(url: str) -> bool:
    """Validate if URL is a valid YouTube URL"""
    try:
        parsed = urlparse(url)
        if parsed.netloc in ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be']:
            return True
        return False
    except:
        return False

def cleanup_old_files():
    """Clean up old downloaded files"""
    try:
        cutoff_time = datetime.utcnow() - timedelta(minutes=Config.CLEANUP_INTERVAL)
        
        for filename in os.listdir(Config.DOWNLOAD_FOLDER):
            filepath = os.path.join(Config.DOWNLOAD_FOLDER, filename)
            if os.path.isfile(filepath):
                file_time = datetime.fromtimestamp(os.path.getctime(filepath))
                if file_time < cutoff_time:
                    os.remove(filepath)
                    
        # Clean up old tasks
        old_tasks = []
        for task_id, task in download_tasks.items():
            created_at = datetime.fromisoformat(task['createdAt'])
            if created_at < cutoff_time:
                old_tasks.append(task_id)
        
        for task_id in old_tasks:
            del download_tasks[task_id]
            
    except Exception as e:
        print(f"Cleanup error: {e}")

# API Routes
@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.utcnow().isoformat(),
        'active_downloads': active_downloads,
        'total_tasks': len(download_tasks)
    })

@app.route('/api/video-info', methods=['POST'])
def get_video_info():
    """Get video information from YouTube URL"""
    try:
        data = request.get_json()
        
        if not data or 'url' not in data:
            return jsonify({'error': 'URL is required'}), 400
        
        url = data['url'].strip()
        
        if not validate_youtube_url(url):
            return jsonify({'error': 'Invalid YouTube URL'}), 400
        
        video_info = downloader.get_video_info(url)
        return jsonify(video_info)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/playlist-info', methods=['POST'])
def get_playlist_info():
    """Get playlist information (basic implementation)"""
    try:
        data = request.get_json()
        
        if not data or 'url' not in data:
            return jsonify({'error': 'URL is required'}), 400
        
        url = data['url'].strip()
        
        if 'playlist' not in url and 'list=' not in url:
            return jsonify({'error': 'Not a playlist URL'}), 400
        
        # Basic playlist info extraction
        opts = {'quiet': True, 'extract_flat': True}
        
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(url, download=False)
            
            playlist_info = {
                'id': info.get('id', ''),
                'title': info.get('title', 'Unknown Playlist'),
                'description': info.get('description', ''),
                'thumbnail': info.get('thumbnail', ''),
                'videoCount': len(info.get('entries', [])),
                'videos': []
            }
            
            # Extract first few videos for preview
            for entry in info.get('entries', [])[:10]:
                if entry:
                    playlist_info['videos'].append({
                        'id': entry.get('id', ''),
                        'title': entry.get('title', 'Unknown'),
                        'thumbnail': f"https://img.youtube.com/vi/{entry.get('id', '')}/maxresdefault.jpg",
                        'duration': entry.get('duration', 0),
                        'uploader': entry.get('uploader', 'Unknown')
                    })
        
        return jsonify(playlist_info)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/download', methods=['POST'])
def download_video():
    """Start video download"""
    try:
        data = request.get_json()
        
        if not data or 'url' not in data:
            return jsonify({'error': 'URL is required'}), 400
        
        url = data['url'].strip()
        format_type = data.get('format', 'mp4')
        quality = data.get('quality', '720p')
        
        if not validate_youtube_url(url):
            return jsonify({'error': 'Invalid YouTube URL'}), 400
        
        if format_type not in ['mp4', 'mp3']:
            return jsonify({'error': 'Invalid format. Use mp4 or mp3'}), 400
        
        task = downloader.download_video(url, format_type, quality)
        return jsonify(task)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/download/<task_id>/progress', methods=['GET'])
def get_download_progress(task_id):
    """Get download progress for a task"""
    if task_id not in download_tasks:
        return jsonify({'error': 'Task not found'}), 404
    
    return jsonify(download_tasks[task_id])

@app.route('/api/download/<task_id>/file', methods=['GET'])
def serve_download_file(task_id):
    """Serve the downloaded file"""
    if task_id not in download_tasks:
        abort(404)
    
    task = download_tasks[task_id]
    
    if task['status'] != 'completed' or not task['filePath']:
        abort(404)
    
    file_path = task['filePath']
    
    if not os.path.exists(file_path):
        abort(404)
    
    return send_file(
        file_path,
        as_attachment=True,
        download_name=os.path.basename(file_path)
    )

# Periodic cleanup
def start_cleanup_scheduler():
    """Start periodic cleanup of old files"""
    def cleanup_worker():
        while True:
            time.sleep(Config.CLEANUP_INTERVAL)
            cleanup_old_files()
    
    thread = threading.Thread(target=cleanup_worker)
    thread.daemon = True
    thread.start()

if __name__ == '__main__':
    # Start cleanup scheduler
    start_cleanup_scheduler()
    
    # Run the app
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('FLASK_ENV') == 'development'
    
    app.run(host='0.0.0.0', port=port, debug=debug)