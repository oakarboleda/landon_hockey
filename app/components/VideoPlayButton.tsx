"use client";

interface VideoPlayButtonProps {
    videoSrc: string;
    label: string;
}

export function VideoPlayButton({ videoSrc, label }: VideoPlayButtonProps) {
    const handlePlay = () => {
        const watchUrl = videoSrc.replace("/embed/", "/watch?v=");
        window.open(watchUrl, "_blank", "noopener,noreferrer");
    };

    return (
        <button
            className="icon-button play-button"
            type="button"
            aria-label={label}
            onClick={handlePlay}
        >
            <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                focusable="false"
            >
                <path d="M7 4.5v15l12-7.5z" />
            </svg>
        </button>
    );
}
