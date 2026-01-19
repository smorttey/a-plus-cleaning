
import React from "react";

interface SectionProps {
    id?: string;
    className?: string;
    children: React.ReactNode;
    light?: boolean; // If true, white background. If false/undefined, could be used for gray/dark.
}

export default function Section({ id, className = "", children, light = true }: SectionProps) {
    return (
        <section
            id={id}
            className={`py-16 md:py-24 ${light ? "bg-white" : "bg-zinc-50"
                } ${className}`}
        >
            <div className="container-custom">{children}</div>
        </section>
    );
}
