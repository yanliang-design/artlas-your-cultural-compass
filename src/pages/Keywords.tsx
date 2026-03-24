import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { feelings, themes, types } from '@/data/mockData';
import { Button } from '@/components/ui/button';

const keywordConfig = {
  feeling: { items: feelings, key: 'feelings' as const, title: 'How should it feel?', subtitle: 'Pick as many as resonate with you. There are no wrong answers.' },
  theme: { items: themes, key: 'themes' as const, title: 'What stories call to you?', subtitle: 'Choose themes that spark your curiosity.' },
  type: { items: types, key: 'types' as const, title: 'What kind of art?', subtitle: 'Select the mediums that excite you most.' },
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
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8 max-w-2xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="text-center mb-10">
        <h1 className="font-handwritten text-4xl md:text-5xl font-bold mb-3">{current.title}</h1>
        <p className="text-muted-foreground">{current.subtitle}</p>
      </div>

      {/* Category tabs */}
      <div className="flex justify-center gap-2 mb-8">
        {(Object.keys(keywordConfig) as Array<keyof typeof keywordConfig>).map((key) => (
          <button
            key={key}
            onClick={() => navigate(`/keywords?category=${key}`, { replace: true })}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all capitalize ${
              category === key ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {key}
          </button>
        ))}
      </div>

      {/* Keyword chips */}
      <div className="flex flex-wrap gap-3 justify-center mb-12">
        {current.items.map((keyword, i) => {
          const isSelected = selected.includes(keyword);
          const rotation = ((i * 7) % 5 - 2.5) * 0.8;
          return (
            <button
              key={keyword}
              onClick={() => toggleKeyword(keyword)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium border-2 transition-all hover-lift ${
                isSelected
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card text-foreground border-dashed border-border hover:border-primary'
              }`}
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              {isSelected && <Check size={14} className="inline mr-1 -mt-0.5" />}
              {keyword}
            </button>
          );
        })}
      </div>

      {/* Discover CTA - always visible, disabled when nothing selected */}
      <div className="text-center">
        {totalSelected > 0 && (
          <p className="font-handwritten text-lg text-muted-foreground mb-4 animate-fade-in">
            {totalSelected} {totalSelected === 1 ? 'keyword' : 'keywords'} selected ✦
          </p>
        )}
        <Button
          onClick={() => navigate('/results')}
          disabled={totalSelected === 0}
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12 text-base rounded-xl font-medium"
        >
          <Sparkles size={16} className="mr-2" />
          Discover art for me
        </Button>
      </div>
    </div>
  );
};

export default Keywords;
