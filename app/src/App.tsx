import { useState } from 'react';
import { Layout } from './components/Layout';
import { SearchBar } from './components/SearchBar';
import { AdCard } from './components/AdCard';
import { GenerationModal } from './components/GenerationModal';
import type { AdCardDocument, GenerationDocument } from './types';
import { Timestamp } from 'firebase/firestore';
import { generateAdCopies } from './services/ai';

// Mock Data
const MOCK_ADS: AdCardDocument[] = [
  {
    id: '1',
    generationId: 'gen1',
    userId: 'user1',
    createdAt: { seconds: 1717200000, nanoseconds: 0 } as Timestamp,
    content: {
      headline: "Streamline Your Workflow",
      body: "Tired of juggling multiple project management tools? 😫 Streamline your workflow and boost productivity with our all-in-one platform. Sign up for a free trial today and see the difference! #ProjectManagement #Productivity"
    },
    tags: ['Facebook', 'SaaS', 'Image Ad'],
    keywords: ['project management', 'productivity', 'workflow'],
    metrics: {
      predictedCtrLabel: 'High',
      copyCount: 120
    },
    isSaved: false,
    isArchived: false
  },
  {
    id: '2',
    generationId: 'gen2',
    userId: 'user1',
    createdAt: { seconds: 1717200000, nanoseconds: 0 } as Timestamp,
    content: {
      headline: "Unlock Creative Potential",
      body: "Unlock your creative potential with our new line of premium art supplies. From vibrant paints to precision brushes, we have everything you need to bring your vision to life. Shop now and get 15% off your first order! 🎨 #ArtSupplies #Creativity"
    },
    tags: ['Instagram', 'E-commerce', 'Carousel'],
    keywords: ['art supplies', 'creativity', 'paints'],
    metrics: {
      predictedCtrLabel: 'High',
      copyCount: 85
    },
    isSaved: false,
    isArchived: false
  },
  {
    id: '3',
    generationId: 'gen3',
    userId: 'user1',
    createdAt: { seconds: 1717200000, nanoseconds: 0 } as Timestamp,
    content: {
      headline: "Tech Troubles?",
      body: "Don't let tech troubles slow you down. Our expert support team is available 24/7 to solve any issue, big or small. Fast, reliable, and affordable. Get a free consultation today! #TechSupport #ITSolutions"
    },
    tags: ['YouTube', 'Services', 'Video Ad'],
    keywords: ['tech support', 'it solutions', 'consultation'],
    metrics: {
      predictedCtrLabel: 'Medium',
      copyCount: 45
    },
    isSaved: false,
    isArchived: false
  },
  {
    id: '4',
    generationId: 'gen4',
    userId: 'user1',
    createdAt: { seconds: 1717200000, nanoseconds: 0 } as Timestamp,
    content: {
      headline: "Luxury Getaway",
      body: "Experience luxury and comfort like never before. Book your stay at our boutique hotel and enjoy stunning views, world-class amenities, and impeccable service. Your perfect getaway awaits. #Travel #LuxuryHotel #Vacation"
    },
    tags: ['Facebook', 'Travel', 'Image Ad'],
    keywords: ['travel', 'luxury hotel', 'vacation'],
    metrics: {
      predictedCtrLabel: 'High',
      copyCount: 200
    },
    isSaved: false,
    isArchived: false
  },
  {
    id: '5',
    generationId: 'gen5',
    userId: 'user1',
    createdAt: { seconds: 1717200000, nanoseconds: 0 } as Timestamp,
    content: {
      headline: "Level Up Skills",
      body: "Ready to level up your skills? Our online courses offer expert-led instruction in coding, design, marketing, and more. Learn at your own pace and invest in your future. Enroll today! #OnlineLearning #Education #CareerDevelopment"
    },
    tags: ['LinkedIn', 'Education', 'Lead Gen'],
    keywords: ['online learning', 'education', 'career'],
    metrics: {
      predictedCtrLabel: 'Medium',
      copyCount: 60
    },
    isSaved: false,
    isArchived: false
  },
  {
    id: '6',
    generationId: 'gen6',
    userId: 'user1',
    createdAt: { seconds: 1717200000, nanoseconds: 0 } as Timestamp,
    content: {
      headline: "Fuel Fitness",
      body: "Fuel your fitness journey with our high-protein snacks. Delicious, convenient, and packed with the nutrients you need to crush your goals. Order now and get a free sample pack! 💪 #Fitness #HealthyEating #Protein"
    },
    tags: ['Instagram', 'E-commerce', 'Story Ad'],
    keywords: ['fitness', 'healthy eating', 'protein'],
    metrics: {
      predictedCtrLabel: 'Low',
      copyCount: 30
    },
    isSaved: false,
    isArchived: false
  }
];

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [ads, setAds] = useState<AdCardDocument[]>(MOCK_ADS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredAds = ads.filter(ad => {
    const query = searchQuery.toLowerCase();
    return (
      ad.content.body.toLowerCase().includes(query) ||
      ad.tags.some(tag => tag.toLowerCase().includes(query)) ||
      ad.keywords.some(keyword => keyword.toLowerCase().includes(query))
    );
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    console.log(`Copied ad ${id}: ${text}`);
  };

  const handleGenerate = async (inputs: GenerationDocument['inputs']) => {
    setIsGenerating(true);
    try {
      const result = await generateAdCopies(inputs);

      // Transform AI result to AdCardDocument
      const newAds: AdCardDocument[] = result.ad_copies.map((copy: any) => ({
        id: Math.random().toString(36).substr(2, 9),
        generationId: 'gen_new',
        userId: 'current_user',
        createdAt: { seconds: Date.now() / 1000, nanoseconds: 0 } as Timestamp,
        content: {
          headline: copy.headline,
          body: copy.body
        },
        tags: copy.tags,
        keywords: [],
        metrics: {
          predictedCtrLabel: copy.predicted_ctr_score === 'High' ? 'High' : 'Medium',
          copyCount: 0
        },
        isSaved: false,
        isArchived: false
      }));

      setAds(prev => [...newAds, ...prev]);
      setIsModalOpen(false);
    } catch (error) {
      console.error('Generation failed:', error);
      alert('Failed to generate ad copies. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Layout>
      <div className="px-4 py-3 flex gap-2">
        <div className="flex-1">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          style={{ backgroundColor: 'var(--color-primary)' }}
        >
          <span className="material-symbols-outlined">add</span>
          New Generation
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', padding: '1rem' }}>
        {filteredAds.map(ad => (
          <AdCard key={ad.id} data={ad} onCopy={handleCopy} />
        ))}
      </div>

      <GenerationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onGenerate={handleGenerate}
        isGenerating={isGenerating}
      />
    </Layout>
  );
}

export default App;
