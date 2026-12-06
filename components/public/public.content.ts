import { t, type Dictionary } from "intlayer";

const publicComponentsContent = {
    key: "public-components",
    content: {
        // For ProjectFilters
        searchPlaceholder: t({
            en: "Search projects...",
            tr: "Proje ara...",
        }),
        all: t({
            en: "All",
            tr: "Tümü",
        }),

        // For ResumeViewer
        viewResume: t({
            en: "View in New Tab",
            tr: "Yeni Sekmede Görüntüle",
        }),
        downloadCv: t({
            en: "Download CV",
            tr: "CV'yi İndir",
        }),
    },
} satisfies Dictionary;

export default publicComponentsContent;
