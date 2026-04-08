'use client';

import styles from './SearchBar.module.css';
import { FiSearch } from 'react-icons/fi';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  selectedCuisine: string;
  setSelectedCuisine: (v: string) => void;
  selectedPrice: string;
  setSelectedPrice: (v: string) => void;
}

export default function SearchBar({
  searchQuery,
  setSearchQuery,
  selectedCuisine,
  setSelectedCuisine,
  selectedPrice,
  setSelectedPrice,
}: SearchBarProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.searchRow}>
        <div className={styles.searchField}>
          <FiSearch size={18} className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search restaurants, cuisines, locations..."
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className={styles.filterField}>
          <select
            className={styles.select}
            value={selectedCuisine}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedCuisine(e.target.value)}
          >
            <option value="all">All Cuisines</option>
            <option value="contemporary">Contemporary</option>
            <option value="coastal">Coastal</option>
            <option value="traditional">Traditional</option>
            <option value="street">Street Food</option>
          </select>
        </div>
        <div className={styles.filterField}>
          <select
            className={styles.select}
            value={selectedPrice}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedPrice(e.target.value)}
          >
            <option value="all">Any Price</option>
            <option value="$">$ Budget</option>
            <option value="$$">$$ Moderate</option>
            <option value="$$$">$$$ Upscale</option>
          </select>
        </div>
      </div>
    </div>
  );
}
