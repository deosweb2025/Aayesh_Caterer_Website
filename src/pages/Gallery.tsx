import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, Expand, Play } from "lucide-react";
import {
  galleryImages,
  galleryVideos,
  type MediaItem,
} from "../data/siteData";
import Container from "../components/common/Container";
import PageHeader from "../components/common/PageHeader";

interface GalleryProps {
  onOpenMedia: (item: MediaItem, list?: MediaItem[]) => void;
}

type FilterTab =
  | "All"
  | "Photos"
  | "Videos"
  | "Culinary Spread"
  | "Luxury Buffets"
  | "Live Counters"
  | "Event Packaging";

const tabs: FilterTab[] = [
  "All",
  "Photos",
  "Videos",
  "Culinary Spread",
  "Luxury Buffets",
  "Live Counters",
  "Event Packaging",
];

const INITIAL_COUNT = 13;
const STEP_COUNT = 16;

export default function Gallery({ onOpenMedia }: GalleryProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const gridTopRef = useRef<HTMLDivElement>(null);

  const orderedImages = useMemo<MediaItem[]>(() => {
    // Showcase clean, watermark-free luxury buffet setup first; place pic1 (1) lower in the grid
    const priorityIds = ["img-45", "img-40", "img-25", "img-35", "img-2", "img-3"];
    const prioritized = priorityIds
      .map((id) => galleryImages.find((item) => item.id === id))
      .filter((item): item is MediaItem => Boolean(item));
    const rest = galleryImages.filter((item) => !priorityIds.includes(item.id));
    return [...prioritized, ...rest];
  }, []);

  const allMedia = useMemo<MediaItem[]>(
    () => [...orderedImages, ...galleryVideos],
    [orderedImages]
  );

  const filteredMedia = useMemo(() => {
    if (activeTab === "All") return allMedia;
    if (activeTab === "Photos") return orderedImages;
    if (activeTab === "Videos") return galleryVideos;
    return orderedImages.filter((item) => item.category === activeTab);
  }, [activeTab, allMedia, orderedImages]);

  const visibleMedia = filteredMedia.slice(0, visibleCount);
  const canLoadMore = visibleCount < filteredMedia.length;
  const canLoadLess = visibleCount > INITIAL_COUNT && filteredMedia.length > INITIAL_COUNT;

  const handleTabChange = (tab: FilterTab) => {
    setActiveTab(tab);
    setVisibleCount(INITIAL_COUNT);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + STEP_COUNT, filteredMedia.length));
  };

  const handleLoadLess = () => {
    setVisibleCount(INITIAL_COUNT);
    gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const getCount = (tab: FilterTab) => {
    if (tab === "All") return allMedia.length;
    if (tab === "Photos") return galleryImages.length;
    if (tab === "Videos") return galleryVideos.length;
    return galleryImages.filter((i) => i.category === tab).length;
  };

  return (
    <div>
      <PageHeader
        variant="gallery"
        eyebrow="Complete Visual Portfolio"
        title="Event & Culinary Gallery"
        subtitle="Explore all 57 real event photographs and 8 live event videos from Aayesh Caterer. Click any image or video to open it in a full-screen box."
      />

      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F0] via-[#F4ECE0] to-[#FAF7F0] py-14 sm:py-20">
        {/* Subtle Animated Gold Sheen */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-45%", "45%", "-45%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 -inset-x-1/2"
          style={{
            background:
              "linear-gradient(115deg, transparent 34%, rgba(197, 155, 67, 0.14) 50%, transparent 66%)",
          }}
        />

        <Container className="relative z-10">
          {/* Filter Bar + Showing Counter */}
          <div
            ref={gridTopRef}
            className="mb-10 flex flex-col justify-between gap-4 border-b border-[#C59B43]/30 pb-6 lg:flex-row lg:items-center"
          >
            <div className="flex flex-wrap items-center gap-2">
              {tabs.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleTabChange(tab)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition cursor-pointer ${
                      active
                        ? "bg-[#B91C1C] text-white shadow-md shadow-[#B91C1C]/20"
                        : "border border-[#C59B43]/35 bg-white text-[#1A1714] hover:border-[#B91C1C]"
                    }`}
                  >
                    {tab} ({getCount(tab)})
                  </button>
                );
              })}
            </div>

            <div className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#5C554C]">
              Showing{" "}
              <span className="text-[#1A1714]">{visibleMedia.length}</span> of{" "}
              <span className="text-[#B91C1C]">{filteredMedia.length}</span>
            </div>
          </div>

          {/* Luxury Bento Media Grid (zero gaps & exact 4-column alignment) */}
          <div className="grid grid-flow-dense grid-cols-2 gap-3.5 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {visibleMedia.map((item, idx) => {
              const isFeatured =
                (activeTab === "All" || activeTab === "Photos") && idx === 0;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => onOpenMedia(item, filteredMedia)}
                  className={`group relative overflow-hidden rounded-2xl border border-[#C59B43]/35 bg-[#141210] shadow-md transition hover:border-[#C59B43] hover:shadow-xl cursor-pointer text-left ${
                    isFeatured
                      ? "col-span-2 aspect-[4/3] sm:col-span-2 sm:row-span-2 sm:aspect-auto"
                      : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={item.type === "video" ? item.poster : item.src}
                    alt={item.title}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover contrast-[1.06] saturate-[1.12] transition duration-700 group-hover:scale-105 ${
                      item.type === "video" ? "opacity-85" : ""
                    }`}
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-70 transition duration-300 group-hover:opacity-95" />

                  {item.type === "video" && (
                    <>
                      <span className="absolute left-3 top-3 rounded bg-[#C59B43] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#141210]">
                        Video Reel
                      </span>
                      <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2C57E]/75 bg-[#B91C1C]/95 text-white shadow-xl transition group-hover:scale-110">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </>
                  )}

                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                    {item.type === "video" ? (
                      <Play className="h-3.5 w-3.5 fill-current" />
                    ) : (
                      <Expand className="h-4 w-4" />
                    )}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#E2C57E]">
                      {item.category}
                    </span>
                    <p
                      className={`font-display line-clamp-1 font-semibold text-white ${
                        isFeatured ? "text-lg sm:text-2xl" : "text-sm sm:text-base"
                      }`}
                    >
                      {item.title}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Load More & Load Less Controls */}
          {(canLoadMore || canLoadLess) && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              {canLoadMore && (
                <button
                  type="button"
                  onClick={handleLoadMore}
                  className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-[#B91C1C]/20 transition hover:bg-[#991B1B] cursor-pointer"
                >
                  <span>
                    Load More (
                    {Math.min(STEP_COUNT, filteredMedia.length - visibleCount)} more)
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </button>
              )}

              {canLoadLess && (
                <button
                  type="button"
                  onClick={handleLoadLess}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1A1714]/25 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#1A1714] shadow-sm transition hover:border-[#C59B43] hover:bg-[#FAF7F0] cursor-pointer"
                >
                  <span>Load Less</span>
                  <ChevronUp className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
