import React from 'react';
import styles from './AdCard.module.css';
import type { AdCardDocument } from '../types';

interface AdCardProps {
    data: AdCardDocument;
    onCopy: (id: string, text: string) => void;
}

export const AdCard: React.FC<AdCardProps> = ({ data, onCopy }) => {
    const { content, tags, metrics } = data;

    const handleCopy = () => {
        onCopy(data.id, content.body);
    };

    // Helper to assign random colors to tags for demo purposes
    const getTagClass = (index: number) => {
        const classes = [styles['tag-blue'], styles['tag-purple'], styles['tag-gray']];
        return classes[index % classes.length];
    };

    return (
        <div className={styles.card}>
            <div className={styles.content}>
                <p className={styles.bodyText}>{content.body}</p>
            </div>

            <div className={styles.tags}>
                {tags.map((tag, index) => (
                    <span key={index} className={`${styles.tag} ${getTagClass(index)}`}>
                        {tag}
                    </span>
                ))}
            </div>

            <div className={styles.footer}>
                <div className={styles.metrics}>
                    <span className="material-symbols-outlined" style={{ color: '#22c55e' }}>trending_up</span>
                    <span className={styles.ctrLabel}>CTR: {metrics.predictedCtrLabel}</span>
                    <span className={styles.subLabel}>({metrics.copyCount} copies)</span>
                </div>

                <button className={styles.copyButton} onClick={handleCopy} title="Copy to clipboard">
                    <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>content_copy</span>
                </button>
            </div>
        </div>
    );
};
