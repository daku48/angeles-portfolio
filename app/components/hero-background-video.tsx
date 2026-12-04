"use client";

export default function HeroBackgroundVideo() {
  return (
    <video
      className="hero-video"
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      aria-hidden="true"
      onLoadedMetadata={({ currentTarget }) => {
        currentTarget.playbackRate = 0.5;
      }}
    >
      <source
        src="/backgrounds/square-particles.mp4"
        type="video/mp4"
      />
    </video>
  );
}
