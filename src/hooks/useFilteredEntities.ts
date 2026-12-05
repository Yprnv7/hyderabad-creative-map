import { useMemo } from 'react';
import { DirectoryEntity, Vertical, Category, SortOption } from '../types';
import { VERTICALS } from '../data/verticals';

interface UseFilteredEntitiesProps {
  entities: DirectoryEntity[];
  macroVertical: Vertical | 'all';
  activeCategory: Category | 'all';
  searchQuery: string;
  activeArea: string;
  sortBy: SortOption;
}

export function useFilteredEntities({
  entities,
  macroVertical,
  activeCategory,
  searchQuery,
  activeArea,
  sortBy,
}: UseFilteredEntitiesProps) {
  // Extract all unique areas from dataset
  const uniqueAreas = useMemo(() => {
    const set = new Set<string>();
    entities.forEach((e) => {
      if (e.area) set.add(e.area);
    });
    return Array.from(set).sort();
  }, [entities]);

  // Categories scoped to macro vertical
  const scopedCategories = useMemo(() => {
    if (macroVertical === 'all') {
      const set = new Set<Category>();
      entities.forEach((e) => set.add(e.category));
      return Array.from(set);
    }
    return VERTICALS[macroVertical]?.categories || [];
  }, [entities, macroVertical]);

  // Compute counts by macro vertical
  const countsByVertical = useMemo(() => {
    const counts: Record<Vertical | 'all', number> = {
      all: entities.length,
      'creative-design': 0,
      'hospitality-nightlife': 0,
      'culture-spaces': 0,
    };
    entities.forEach((e) => {
      if (counts[e.vertical] !== undefined) {
        counts[e.vertical]++;
      }
    });
    return counts;
  }, [entities]);

  // Compute counts by category
  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    entities.forEach((e) => {
      counts[e.category] = (counts[e.category] || 0) + 1;
    });
    return counts;
  }, [entities]);

  // Core two-tier filtered & sorted list
  const filteredEntities = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return entities
      .filter((item) => {
        // Tier 1: Macro Vertical
        if (macroVertical !== 'all' && item.vertical !== macroVertical) {
          return false;
        }

        // Tier 2: Granular Category
        if (activeCategory !== 'all' && item.category !== activeCategory) {
          return false;
        }

        // Tier 3: Area Filter
        if (activeArea !== 'all' && item.area !== activeArea) {
          return false;
        }

        // Tier 4: Search Query (searches name, area, tags, category, AND leadership/founder names)
        if (q) {
          const matchName = item.name.toLowerCase().includes(q);
          const matchArea = item.area.toLowerCase().includes(q);
          const matchCategory = item.category.toLowerCase().includes(q);
          const matchTagline = item.tagline.toLowerCase().includes(q);
          const matchDescription = item.description.toLowerCase().includes(q);
          const matchTags = item.tags.some((t) => t.toLowerCase().includes(q));
          const matchLeadership = item.leadership.some(
            (l) => l.name.toLowerCase().includes(q) || l.role.toLowerCase().includes(q)
          );

          if (!matchName && !matchArea && !matchCategory && !matchTagline && !matchDescription && !matchTags && !matchLeadership) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name);
        }
        if (sortBy === 'area') {
          return a.area.localeCompare(b.area);
        }
        // Default: featured first, then name
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.name.localeCompare(b.name);
      });
  }, [entities, macroVertical, activeCategory, activeArea, searchQuery, sortBy]);

  return {
    filteredEntities,
    uniqueAreas,
    scopedCategories,
    countsByVertical,
    countsByCategory,
  };
}
