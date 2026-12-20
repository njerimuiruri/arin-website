import { ArrowUpRight, BookOpen, Download } from "lucide-react";

// ARIN Year in Review 2026, the annual newsletter. The PDF and images are static files in /public,
// so this section renders even when the API is unavailable.
export const YEAR_IN_REVIEW_PDF = "/documents/ARIN-Year-In-Review-2026-Newsletter.pdf";
const IMG = "/images/year-in-review-2026";

const highlights = [
    { value: "400+", label: "Fellows across 38 countries" },
    { value: "6", label: "COP31 side events" },
    { value: "42", label: "Friday Review webinars" },
    { value: "100", label: "AI fellows shortlisted" },
    { value: "225+", label: "BioCAM4 applications" },
    { value: "2", label: "Institutional MoUs signed" },
];

// `page` jumps the browser's PDF viewer to the story behind each photo.
const gallery = [
    { src: `${IMG}/climate-finance-conference.jpg`, caption: "3rd Africa Climate Finance Conference, Kampala", page: 14 },
    { src: `${IMG}/cop31-side-event.jpg`, caption: "ARIN at COP31, Antalya", page: 15 },
    { src: `${IMG}/lama-sama-report.jpg`, caption: "LAMA: measuring resilience from the ground up", page: 8 },
    { src: `${IMG}/lreb-mou-signing.jpg`, caption: "MoU with the Lake Region Economic Bloc", page: 17 },
    { src: `${IMG}/biocam4.jpg`, caption: "BioCAM4: climate, nature and health", page: 9 },
    { src: `${IMG}/ai-climate-resilience.jpg`, caption: "AI for Climate Resilience Fellowship", page: 11 },
];

type Props = {
    /** "home" adds the section heading used on the landing page. */
    variant?: "home" | "page";
};

export default function YearInReview2026({ variant = "home" }: Props) {
    return (
        <section className="relative w-full overflow-hidden border-t border-white/10 bg-linear-to-br from-[#021d49] via-[#032a5e] to-[#021d49] text-white">
            <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-16">
                <div className="grid lg:grid-cols-[minmax(0,340px)_1fr] gap-10 lg:gap-14 items-center">
                    {/* Cover */}
                    <a
                        href={YEAR_IN_REVIEW_PDF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative mx-auto w-full max-w-[300px] lg:max-w-none"
                        aria-label="Open the ARIN Year in Review 2026 Newsletter (PDF, opens in a new tab)"
                    >
                        <img
                            src={`${IMG}/cover.jpg`}
                            alt="ARIN Year in Review 2026 Newsletter cover"
                            className="w-full rounded-lg shadow-2xl ring-1 ring-white/10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-1deg]"
                        />
                        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-[#021d49] opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100">
                            <BookOpen className="w-4 h-4" /> Read the newsletter
                        </span>
                    </a>

                    {/* Story */}
                    <div>
                        <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#00c4b3]">
                            {variant === "home" ? "Annual Newsletter · The story of 2026" : "Featured · Annual newsletter"}
                        </p>
                        <h2 className="mt-3 text-3xl md:text-4xl font-bold leading-tight">
                            ARIN Year in Review 2026 Newsletter
                        </h2>
                        <p className="mt-2 text-lg text-blue-100">From evidence to action: a year of African-led impact</p>
                        <p className="mt-4 text-sm md:text-base text-blue-100/90 leading-relaxed max-w-2xl">
                            The launch of ARIN Press, the 3rd Africa Climate Finance Conference in Kampala, six side events at
                            COP31 and new partnerships with Niko Green and the Lake Region Economic Bloc. This is how ARIN
                            connected African research with the people and institutions able to put it to use in 2026.
                        </p>

                        <dl className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {highlights.map((h) => (
                                <div key={h.label} className="rounded-lg bg-white/5 border border-white/10 px-4 py-3">
                                    <dt className="sr-only">{h.label}</dt>
                                    <dd className="text-2xl font-bold text-[#00c4b3]">{h.value}</dd>
                                    <dd className="text-xs text-blue-100 mt-0.5">{h.label}</dd>
                                </div>
                            ))}
                        </dl>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <a
                                href={YEAR_IN_REVIEW_PDF}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-[#00c4b3] px-5 py-3 text-sm font-semibold text-[#021d49] shadow-lg hover:bg-[#00ddc9] transition-colors"
                            >
                                Read the full newsletter <ArrowUpRight className="w-4 h-4" />
                            </a>
                            <a
                                href={YEAR_IN_REVIEW_PDF}
                                download="ARIN-Year-In-Review-2026-Newsletter.pdf"
                                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                            >
                                <Download className="w-4 h-4" /> Download PDF (19 MB)
                            </a>
                            {variant === "home" && (
                                <a
                                    href="/press/newsletters"
                                    className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-blue-100 hover:text-white underline-offset-4 hover:underline"
                                >
                                    All newsletters
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Photo highlights from the document */}
                <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {gallery.map((g) => (
                        <a
                            key={g.src}
                            href={`${YEAR_IN_REVIEW_PDF}#page=${g.page}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative block aspect-4/3 overflow-hidden rounded-lg bg-white/5"
                        >
                            <img
                                src={g.src}
                                alt={g.caption}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-[#021d49]/90 via-[#021d49]/10 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 flex items-end justify-between gap-2">
                                <p className="text-xs md:text-sm font-semibold leading-snug">{g.caption}</p>
                                <ArrowUpRight className="w-4 h-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
