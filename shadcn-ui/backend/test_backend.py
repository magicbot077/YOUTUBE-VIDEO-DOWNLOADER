#!/usr/bin/env python3
"""
Test script for YouTube Video Downloader Backend
"""

import requests
import json

# Test the backend API
def test_backend():
    base_url = "http://localhost:5000/api"
    
    # Test health check
    print("Testing health check...")
    try:
        response = requests.get(f"{base_url}/health")
        print(f"Health check: {response.status_code} - {response.json()}")
    except Exception as e:
        print(f"Health check failed: {e}")
        return
    
    # Test video info extraction
    print("\nTesting video info extraction...")
    test_url = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"  # Rick Roll - always available
    
    try:
        response = requests.post(
            f"{base_url}/video-info",
            headers={"Content-Type": "application/json"},
            data=json.dumps({"url": test_url})
        )
        
        if response.status_code == 200:
            video_info = response.json()
            print(f"Video info extracted successfully:")
            print(f"  Title: {video_info.get('title')}")
            print(f"  Duration: {video_info.get('duration')} seconds")
            print(f"  Views: {video_info.get('viewCount')}")
            print(f"  Uploader: {video_info.get('uploader')}")
            print(f"  Available formats: {len(video_info.get('formats', []))}")
        else:
            print(f"Video info extraction failed: {response.status_code} - {response.text}")
            
    except Exception as e:
        print(f"Video info extraction failed: {e}")

if __name__ == "__main__":
    test_backend()