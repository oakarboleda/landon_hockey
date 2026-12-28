"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface RevealProps {
    children: ReactNode;
    className?: string;
    index?: number;
    as?: "div" | "li";
}

export function Reveal({ children, className = "", index, as = "div" }: RevealProps) {
    const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (!("IntersectionObserver" in window)) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    setVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { rootMargin: "0px 0px -10% 0px" }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const style =
        index !== undefined ? ({ "--i": index } as CSSProperties) : undefined;
    const classes = `${className} ${visible ? "is-visible" : ""}`.trim();

    if (as === "li") {
        return (
            <li ref={ref} data-reveal="" className={classes} style={style}>
                {children}
            </li>
        );
    }

    return (
        <div ref={ref} data-reveal="" className={classes} style={style}>
            {children}
        </div>
    );
}
