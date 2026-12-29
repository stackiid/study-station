import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { PageHero } from "../components/ui/PageHero";
import { YoutuberCategoryFilter } from "../components/ui/YoutuberCategoryFilter";
import { AnimatedGridItem } from "../components/ui/AnimatedGridItem";
import { SearchInput } from "../components/search/SearchInput";
import { YoutuberCard } from "../components/cards/YoutuberCard";
import { EmptyState } from "../components/ui/EmptyState";
import { youtubers } from "../data/youtubers";
import {
  getYoutuberCategories,
  channelMatchesCategory,
} from "../utils/youtuberCategories";
import { normalizeSearchText } from "../utils/search";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function Youtubers() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get("category");
  const [query, setQuery] = useState("");
  const reducedMotion = useReducedMotion();

  const availableCategories = useMemo(() => getYoutuberCategories(), []);

  const category =
    availableCategories.find((item) => item.id === categoryId)?.id ?? null;
  const term = normalizeSearchText(query);

  // Build search text and featured order once, independently of both inputs.
  const directory = useMemo(
    () =>
      youtubers
        .map((channel) => ({
          channel,
          text: normalizeSearchText(
            [
              channel.channelName,
              channel.handle,
              channel.description,
              channel.knownFor,
              ...channel.categories,
              ...channel.tags,
            ].join(" "),
          ),
        }))
        .sort(
          (a, b) => Number(!!b.channel.featured) - Number(!!a.channel.featured),
        ),
    [],
  );

  const inCategory = useMemo(
    () =>
      directory.filter(({ channel }) =>
        channelMatchesCategory(channel, category),
      ),
    [directory, category],
  );
  const results = term
    ? inCategory.filter(({ text }) => text.includes(term))
    : inCategory;

  function changeCategory(id: string | null) {
    const next = new URLSearchParams(searchParams);
    if (id) next.set("category", id);
    else next.delete("category");
    setSearchParams(next);
  }

  function resetFilters() {
    setQuery("");
    if (categoryId) changeCategory(null);
  }

  return (
    <>
      <PageHero
        eyebrow="Curated YouTube channels"
        title="Learn from creators worth following"
        description="Find channels that teach programming, design, science and more. Search by name or narrow the list by category."
      >
        <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery("")}
            placeholder="Search by name or topic"
            aria-label="Search YouTube channels"
          />
          <YoutuberCategoryFilter
            categories={availableCategories}
            active={category}
            onChange={changeCategory}
            totalCount={youtubers.length}
          />
        </div>
      </PageHero>

      <section className="container-page pt-6 pb-12 sm:pt-8 sm:pb-14">
        <div className="flex min-h-10 items-center justify-between gap-3 text-sm">
          <p
            role="status"
            aria-atomic="true"
            className="font-medium text-ink-500"
          >
            <span className="font-bold text-teal-900">{results.length}</span>
            {category || term
              ? ` of ${youtubers.length} channels`
              : " curated channels"}
          </p>
          {(category || term) && (
            <button
              type="button"
              onClick={resetFilters}
              className="flex items-center gap-2 py-2.5 font-semibold text-teal-700 hover:text-teal-900 hover:underline"
            >
              <i
                className="fa-solid fa-rotate-left text-xs"
                aria-hidden="true"
              />
              Reset filters
            </button>
          )}
        </div>

        <div className="mt-3">
          <AnimatePresence mode="popLayout">
            {results.length > 0 ? (
              <motion.div
                key="grid"
                layout
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {results.map(({ channel }) => (
                    <AnimatedGridItem key={channel.id}>
                      <YoutuberCard channel={channel} />
                    </AnimatedGridItem>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: reducedMotion ? 0 : 0.2 }}
              >
                <EmptyState
                  title="No channels match those filters"
                  description="Try a different category or search term."
                  action={
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="text-sm font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-800"
                    >
                      Reset all filters
                    </button>
                  }
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
