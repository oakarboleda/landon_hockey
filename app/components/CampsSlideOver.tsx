"use client";

import { useId, useRef } from "react";
import { CAMPS } from "../data/player";

export function CampsSlideOver() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    const open = () => dialogRef.current?.showModal();
    const close = () => dialogRef.current?.close();

    return (
        <>
            <button
                className="button button-secondary camps-trigger"
                type="button"
                aria-haspopup="dialog"
                aria-controls="camps-slide-over"
                onClick={open}
            >
                View camps
            </button>
            <dialog
                ref={dialogRef}
                id="camps-slide-over"
                className="slide-over"
                aria-labelledby={titleId}
                closedby="any"
                onClick={(event) => {
                    if (event.target === event.currentTarget) close();
                }}
            >
                <div className="slide-over-panel">
                    <div className="slide-over-header">
                        <h1 id={titleId}>Camps</h1>
                        <button
                            className="slide-over-close"
                            type="button"
                            aria-label="Close camps"
                            autoFocus
                            onClick={close}
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                aria-hidden="true"
                                focusable="false"
                            >
                                <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>
                    </div>
                    <p className="slide-over-note">
                        Completed camp, clinic, and skills registrations.
                    </p>
                    <ol className="camps-list">
                        {CAMPS.map((camp) => (
                            <li key={`${camp.name}-${camp.completed}`}>
                                <p className="camps-type">{camp.type}</p>
                                <strong>{camp.name}</strong>
                                <span>{camp.organization}</span>
                                <span>Completed {camp.completed}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </dialog>
        </>
    );
}
