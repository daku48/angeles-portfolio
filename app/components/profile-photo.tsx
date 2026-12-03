"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProfilePhoto() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="profile-photo">
      {imageFailed ? (
        <div className="profile-placeholder">
          <svg
            className="profile-placeholder-icon"
            viewBox="0 0 120 140"
            aria-hidden="true"
          >
            <circle cx="60" cy="38" r="26" fill="currentColor" />
            <path
              d="M12 132c2-29 21-48 48-48s46 19 48 48H12Z"
              fill="currentColor"
            />
          </svg>
        </div>
      ) : (
        <Image
          className="profile-image"
          src="/profile/me.jpg"
          alt="Portrait of Dirke Romaine D. Angeles"
          width={480}
          height={600}
          sizes="(max-width: 850px) 100vw, 35vw"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  );
}
