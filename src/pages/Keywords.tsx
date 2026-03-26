import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, Search } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { feelings, themes, types } from '@/data/mockData';

const keywordConfig = {
  feeling: { items: feelings, key: 'feelings' as const, title: 'How should it feel?', subtitle: 'Pick moods that resonate with you.' },
  theme: { items: themes, key: 'themes' as const, title: 'What stories interest you?', subtitle: 'Choose subjects that spark curiosity.' },
  type: { items: types, key: 'types' as const, title: 'What kind of art?', subtitle: 'Pick the mediums you enjoy.' },
};

const Keywords = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const category = (searchParams.get('category') || 'feeling') as keyof typeof keywordConfig;
  const { preferences, setPreferences } = useApp();
  const current = keywordConfig[category] || keywordConfig.feeling;
  const selected = preferences[current.key];

  const totalSelected = preferences.feelings.length + preferences.themes.length + preferences.types.length;

  const toggleKeyword = (keyword: string) => {
    const updated = selected.includes(keyword)
      ? selected.filter(k => k !== keyword)
      : [...selected, keyword];
    setPreferences({ ...preferences, [current.key]: updated });
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] px-4 py-8 max-w-xl mx-auto relative">
      {/* Hand-drawn decorations */}
      <div className="absolute top-20 right-6 font-hand text-2xl text-primary/[0.08] select-none pointer-events-none hidden lg:block animate-float">✦</div>
      <div className="absolute top-[60%] left-4 font-hand text-xl text-primary/[0.06] select-none pointer-events-none hidden lg:block">～✧</div>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors text-sm">
        <ArrowLeft size={14} /> Back
      </button>

      <div className="mb-8">
        <p className="editorial-label mb-3">{category}</p>
        <h1 className="font-display text-2xl md:text-3xl font-semibold mb-2 tracking-tight">{current.title}</h1>
        <p className="text-muted-foreground text-sm">{current.subtitle}</p>
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-3" />
      </div>

      {/* Category tabs */}
      <div className="flex gap-1 mb-8 border-b border-border">
        {(Object.keys(keywordConfig) as Array<keyof typeof keywordConfig>).map((key) => (
          <button
            key={key}
            onClick={() => navigate(`/keywords?category=${key}`, { replace: true })}
            className={`px-4 py-2.5 text-sm font-medium transition-all capitalize border-b-2 -mb-px ${
              category === key ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {key}
          </button>
        ))}
      </div>

      {/* Keyword chips */}
      <div className="flex flex-wrap gap-2 mb-10">
        {current.items.map((keyword) => {
          const isSelected = selected.includes(keyword);
          return (
            <button
              key={keyword}
              onClick={() => toggleKeyword(keyword)}
              className={`px-3.5 py-2 rounded-full text-sm font-medium border transition-all ${
                isSelected
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card text-foreground border-border hover:border-primary/40'
              }`}
            >
              {isSelected && <Check size={13} className="inline mr-1 -mt-0.5" />}
              {keyword}
            </button>
          );
        })}
      </div>

      {/* Search CTA */}
      <div className="sticky bottom-6">
        <button
          onClick={() => navigate('/results')}
          disabled={totalSelected === 0}
          className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 h-12 rounded-lg text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors shadow-sm"
        >
          <Search size={15} />
          Discover art for me
          {totalSelected > 0 && <span className="opacity-70">· {totalSelected} selected</span>}
        </button>
      </div>
    </div>
  );
};

export default Keywords;
