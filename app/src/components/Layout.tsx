import React from 'react';
import styles from './Layout.module.css';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className={styles.layout}>
            <header className={styles.header}>
                <div className={styles.logoSection}>
                    <div className={styles.logo}>
                        <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z" fill="currentColor"></path>
                        </svg>
                    </div>
                    <h2 className={styles.title}>Ad Copy Library</h2>
                </div>

                <div className={styles.actions}>
                    <button className={styles.iconButton}>
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <div
                        className={styles.avatar}
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBqJBTuBhNr8l1ouiOrEDFMU6iw2n6v-X0WgxWIN90gR8xJIZeS8bIH5O50b881YIAZt67Kl_TgtBiVrgf-CU-KZMk3O-nFdPZrWwqMLt9Q9ZILL5WPq2WMXjbV5of4OCE25RQ9pWJ3QoWywIroOGkQBazIN_5qT8OSoUtrS7-9sFMhhIf0U26oxxejXVGk0YcPO4zc4kvDjCx5-0vpJvNtcxQA9jhIycXU-nnXLfxq7L6yDjXNM0wTsbCw6F6DqcYyA7sCi5a51DE")' }}
                    ></div>
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.contentContainer}>
                    <div className={styles.hero}>
                        <h1 className={styles.heroTitle}>Ad Copy Inspiration Library</h1>
                        <p className={styles.heroSubtitle}>
                            Improve your ad copy generation efficiency by 30%. Search our library of high-performing ad copy.
                        </p>
                    </div>
                    {children}
                </div>
            </main>
        </div>
    );
};
