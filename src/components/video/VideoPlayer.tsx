'use client';

import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, FileText, CheckCircle2, RotateCcw, RotateCw } from 'lucide-react';
import { UnitVideo } from '@/types/database';
import { getAppStore } from '@/lib/store';

interface Props {
  video: UnitVideo;
}

export const VideoPlayer: React.FC<Props> = ({ video }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const store = getAppStore();

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const changeSpeed = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setIsCompleted(true);
    store.completeVideo(video.id);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const mins = Math.floor(secs / 60);
    const remainderSecs = Math.floor(secs % 60);
    return `${mins}:${remainderSecs < 10 ? '0' : ''}${remainderSecs}`;
  };

  return (
    <div className="space-y-6">
      <div
        ref={containerRef}
        className="relative rounded-3xl overflow-hidden bg-black border border-slate-800 shadow-2xl group"
      >
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={video.thumbnailUrl}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          className="w-full aspect-video object-cover"
        />

        {/* Video Overlay Controls */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-bold text-lg drop-shadow">{video.title}</h3>
            {isCompleted && (
              <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500 text-white font-bold text-xs shadow-md">
                <CheckCircle2 className="w-4 h-4" /> Watched
              </span>
            )}
          </div>

          <div className="space-y-3">
            {/* Seek Bar */}
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              className="w-full accent-brand-500 cursor-pointer h-1.5 bg-white/30 rounded-lg"
            />

            <div className="flex items-center justify-between text-white text-xs font-semibold">
              <div className="flex items-center gap-4">
                <button onClick={togglePlay} className="p-2 rounded-full bg-brand-500 hover:bg-brand-400">
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>

                <button onClick={toggleMute} className="hover:text-brand-400">
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>

                <span>{formatTime(currentTime)} / {formatTime(duration)}</span>
              </div>

              <div className="flex items-center gap-3">
                {/* Speed Controls */}
                <div className="flex gap-1 bg-white/10 p-1 rounded-lg">
                  {[0.75, 1, 1.25, 1.5].map((speed) => (
                    <button
                      key={speed}
                      onClick={() => changeSpeed(speed)}
                      className={`px-2 py-0.5 rounded text-xs font-bold ${
                        playbackSpeed === speed ? 'bg-brand-500 text-white' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>

                <button onClick={() => setShowTranscript(!showTranscript)} className="hover:text-cyan-400">
                  <FileText className="w-5 h-5" />
                </button>

                <button onClick={toggleFullscreen} className="hover:text-brand-400">
                  <Maximize className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transcript Drawer */}
      {showTranscript && (
        <div className="p-6 rounded-2xl bg-slate-900 text-slate-200 border border-slate-800 space-y-2 animate-fadeIn">
          <span className="text-xs uppercase font-extrabold text-cyan-400 tracking-wider">Video Subtitles / Transcript</span>
          <p className="text-sm leading-relaxed whitespace-pre-line">{video.transcript}</p>
        </div>
      )}
    </div>
  );
};
