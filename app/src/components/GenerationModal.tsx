import React, { useState } from 'react';
import styles from './GenerationModal.module.css';
import type { GenerationDocument } from '../types';

interface GenerationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onGenerate: (inputs: GenerationDocument['inputs']) => void;
    isGenerating: boolean;
}

export const GenerationModal: React.FC<GenerationModalProps> = ({
    isOpen,
    onClose,
    onGenerate,
    isGenerating
}) => {
    const [inputs, setInputs] = useState<GenerationDocument['inputs']>({
        productName: '',
        targetAudience: '',
        tone: 'Professional',
        features: ''
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onGenerate(inputs);
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Generate Ad Copies</h3>
                    <button className={styles.closeButton} onClick={onClose}>
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <label className={styles.label}>Product Name</label>
                        <input
                            className={styles.input}
                            value={inputs.productName}
                            onChange={(e) => setInputs({ ...inputs, productName: e.target.value })}
                            placeholder="e.g., Whitening Toothpaste"
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Target Audience</label>
                        <input
                            className={styles.input}
                            value={inputs.targetAudience}
                            onChange={(e) => setInputs({ ...inputs, targetAudience: e.target.value })}
                            placeholder="e.g., Office workers, 25-35"
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Key Features</label>
                        <textarea
                            className={styles.textarea}
                            value={inputs.features}
                            onChange={(e) => setInputs({ ...inputs, features: e.target.value })}
                            placeholder="List main benefits and features..."
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Tone</label>
                        <select
                            className={styles.select}
                            value={inputs.tone}
                            onChange={(e) => setInputs({ ...inputs, tone: e.target.value })}
                        >
                            <option value="Professional">Professional</option>
                            <option value="Humorous">Humorous</option>
                            <option value="Urgent">Urgent</option>
                            <option value="Emotional">Emotional</option>
                            <option value="Luxury">Luxury</option>
                        </select>
                    </div>

                    <div className={styles.footer}>
                        <button type="button" className={`${styles.button} ${styles.cancelButton}`} onClick={onClose}>
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className={`${styles.button} ${styles.submitButton}`}
                            disabled={isGenerating}
                        >
                            {isGenerating ? (
                                <>
                                    <span className="material-symbols-outlined" style={{ animation: 'spin 1s linear infinite' }}>refresh</span>
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined">auto_awesome</span>
                                    Generate
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
