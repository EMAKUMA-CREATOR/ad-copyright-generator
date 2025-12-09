import React from 'react';
import styles from './SearchBar.module.css';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
    return (
        <div>
            <div className={styles.container}>
                <div className={styles.searchWrapper}>
                    <div className={styles.inputGroup}>
                        <div className={styles.iconWrapper}>
                            <span className="material-symbols-outlined">search</span>
                        </div>
                        <input
                            className={styles.input}
                            placeholder="Search by keyword, brand, or niche..."
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className={styles.filters}>
                {['Sort By: Highest CTR', 'Platform', 'Ad Format', 'Tone', 'Industry'].map((filter) => (
                    <button key={filter} className={styles.filterButton}>
                        {filter}
                        <span className="material-symbols-outlined" style={{ fontSize: '1.125rem', color: 'var(--color-text-muted-light)' }}>arrow_drop_down</span>
                    </button>
                ))}
            </div>
        </div>
    );
};
