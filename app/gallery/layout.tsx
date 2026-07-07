import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Gallery | A+ Cleaning Services",
    description: "View our portfolio of cleaning projects in Accra. Before and after photos of our work.",
};

export default function GalleryLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
