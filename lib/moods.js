/** Compatibility re-exports. New code should import from catalog.js. */
export {
  ALL,
  MOODS,
  STYLES,
  PAGES,
  pageBySlug,
  moodBySlug,
  moodById,
  styleById,
  styleByStem,
  itemsForMood,
  itemsForMood as progressionsFor,
  itemsForStyle,
  itemsFiltered,
} from "./catalog.js";
