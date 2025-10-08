#!/usr/bin/env python3
"""
Simple script to start the YouTube Video Downloader backend
"""

import subprocess
import sys
import os

def install_requirements():
    """Install required packages"""
    print("Installing required packages...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✅ Requirements installed successfully!")
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed to install requirements: {e}")
        return False
    return True

def start_server():
    """Start the Flask server"""
    print("Starting YouTube Video Downloader backend...")
    print("Backend will be available at: http://localhost:5000")
    print("API endpoints:")
    print("  - POST /api/video-info")
    print("  - POST /api/download")
    print("  - GET /api/download/{task_id}/progress")
    print("  - GET /api/download/{task_id}/file")
    print("  - GET /api/health")
    print("\nPress Ctrl+C to stop the server\n")
    
    try:
        # Set environment variables
        os.environ['FLASK_ENV'] = 'development'
        os.environ['FLASK_DEBUG'] = '1'
        
        # Start the Flask app
        subprocess.run([sys.executable, "app.py"])
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")

if __name__ == "__main__":
    print("🚀 YouTube Video Downloader Backend Starter")
    print("=" * 50)
    
    # Check if we're in the right directory
    if not os.path.exists("app.py"):
        print("❌ Error: app.py not found. Please run this script from the backend directory.")
        sys.exit(1)
    
    # Install requirements if needed
    if os.path.exists("requirements.txt"):
        install_requirements()
    
    # Start the server
    start_server()