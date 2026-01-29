from yt_dlp import YoutubeDL
import shutil
import sys

def has_ffmpeg():
    return shutil.which("ffmpeg") is not None

def download_video_or_subs(youtube_url=None, video_id=None, lang="en"):
    if not youtube_url and not video_id:
        raise ValueError("Provide youtube_url or video_id")

    url = youtube_url or f"https://www.youtube.com/watch?v={video_id}"

    # Step 1: Extract metadata only
    with YoutubeDL({"quiet": True}) as ydl:
        info = ydl.extract_info(url, download=False)

    subtitles_exist = bool(info.get("subtitles")) or bool(info.get("automatic_captions"))
    ffmpeg_available = has_ffmpeg()

    print(f"Subtitles found: {subtitles_exist}")
    print(f"FFmpeg available: {ffmpeg_available}")

    # Step 2: Build options
    opts = {
        "outtmpl": "%(title)s [%(id)s].%(ext)s",
        "writesubtitles": subtitles_exist,
        "writeautomaticsub": subtitles_exist,
        "subtitleslangs": [lang],
        "subtitlesformat": "srt",
    }

    if ffmpeg_available:
        opts["format"] = "best"
        opts["merge_output_format"] = "mp4"
    else:
        # fallback that doesn't require ffmpeg
        opts["format"] = "best"

    # Step 3: Download
    with YoutubeDL(opts) as ydl:
        ydl.download([url])

    print("✅ Done.")

if __name__ == "__main__":
    # Example usage:
    download_video_or_subs(
        youtube_url="https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        lang="en"
    )

    # Or:
    # download_video_or_subs(video_id="dQw4w9WgXcQ", lang="en")
