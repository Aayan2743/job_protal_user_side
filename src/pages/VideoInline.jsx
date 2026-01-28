// src/components/VideoInline.jsx
import React, { useState, useMemo } from "react";
import PropTypes from "prop-types";

/**
 * VideoInline
 * Props:
 *  - videoUrl: string (YouTube URL or direct video file URL)
 *  - poster (optional): fallback poster image
 */
export default function VideoInline({ videoUrl, poster }) {
  const [isPlaying, setIsPlaying] = useState(false);

  // extract YouTube ID if URL is a YouTube link
  const ytId = useMemo(() => {
    if (!videoUrl || typeof videoUrl !== "string") return null;
    // common YouTube url patterns
    const match =
      videoUrl.match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|.*v=)|youtu\.be\/)([A-Za-z0-9_-]{11})/
      ) || videoUrl.match(/^([A-Za-z0-9_-]{11})$/);
    return match ? match[1] : null;
  }, [videoUrl]);

  // detect direct video file (mp4, webm)
  const isDirectVideo = useMemo(() => {
    if (!videoUrl) return false;
    return /\.(mp4|webm|ogg)(\?.*)?$/i.test(videoUrl);
  }, [videoUrl]);

  // poster URL for thumbnail: YouTube or provided poster
  const thumbnail = ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : poster;

  if (!videoUrl) return null;

  return (
    <div className="video-inline">
      {!isPlaying ? (
        <div className="video-thumb" onClick={() => setIsPlaying(true)} role="button" tabIndex={0}
             onKeyDown={(e) => { if (e.key === "Enter") setIsPlaying(true); }}>
          {thumbnail ? (
            <img src={thumbnail} alt="video thumbnail" className="video-thumb-img" />
          ) : (
            <div className="video-thumb-placeholder">Play Video</div>
          )}

          <button className="video-play-btn" aria-label="Play video">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="28" cy="28" r="28" fill="rgba(0,0,0,0.6)" />
              <path d="M22 18v20l16-10L22 18z" fill="#fff" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="video-player-wrapper" style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
          {ytId ? (
            <iframe
              title="inline-youtube"
              src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            />
          ) : isDirectVideo ? (
            <video
              src={videoUrl}
              controls
              autoPlay
              playsInline
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
              poster={poster}
            />
          ) : (
            // non-YouTube remote URL that isn't a direct file; attempt to embed in iframe
            <iframe
              title="inline-video-generic"
              src={videoUrl}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            />
          )}
        </div>
      )}
    </div>
  );
}

VideoInline.propTypes = {
  videoUrl: PropTypes.string,
  poster: PropTypes.string,
};
