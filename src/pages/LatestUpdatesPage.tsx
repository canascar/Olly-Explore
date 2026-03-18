import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { LeftNav } from '@/components/LeftNav';
import { useOllyState } from '@/contexts/OllyStateContext';
import { useAlertInvestigation } from '@/hooks/useAlertInvestigation';
import {
  MOCK_FEED_ITEMS,
  FeedList,
  ApplicationMapView,
  ServiceView,
  ViewToggleGroup,
} from '@/pages/HomePage';

export function LatestUpdatesPage() {
  const { state: ollyState } = useOllyState();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [navMode, setNavMode] = useState<'collapsed' | 'expanded'>('collapsed');

  useAlertInvestigation();

  const isInvestigating = ollyState === 'investigating';
  const [insightsReady, setInsightsReady] = useState(!isInvestigating);

  useEffect(() => {
    if (isInvestigating && !insightsReady) {
      const timer = setTimeout(() => setInsightsReady(true), 6000);
      return () => clearTimeout(timer);
    }
  }, [isInvestigating, insightsReady]);

  const filteredItems = searchQuery.trim()
    ? MOCK_FEED_ITEMS.filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : MOCK_FEED_ITEMS;

  return (
    <div
      className={`flex h-screen ${isInvestigating ? 'animate-gradient-bg-investigating' : 'animate-gradient-bg'}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 z-0 ${isInvestigating ? 'frosted-overlay-investigating' : 'frosted-overlay'}`}
      />

      <LeftNav
        mode={navMode}
        onWorkspaceClick={(id) => navigate(`/workspace/${id}`)}
        onHomeClick={() => navigate('/')}
        onExpandClick={() => setNavMode('expanded')}
        onCollapseClick={() => setNavMode('collapsed')}
        showHomeButton={true}
      />

      <main className="relative z-10 flex flex-1 overflow-hidden">
        <div className="flex flex-1 flex-col items-center pb-10 pt-10 overflow-y-auto">
          <div className="relative flex flex-col items-center w-full max-w-[1000px] px-4">
            <div className="flex flex-col items-center w-full px-2">
              {/* Title row */}
              <div className="flex w-full items-center justify-between pt-4 pb-4 border-b border-sky-300/70 dark:border-sky-900">
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-normal text-oui-full-shade tracking-tight">
                    Latest updates
                  </h1>
                  <div
                    className={`flex items-center gap-2 px-3 h-7 rounded-full border ${
                      isInvestigating
                        ? 'border-red-400 bg-red-500/10 text-red-600'
                        : 'border-green-400 bg-green-500/10 text-green-600'
                    }`}
                  >
                    <span className="relative flex h-2 w-2">
                      <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${isInvestigating ? 'bg-red-500' : 'bg-green-500'}`} />
                      <span className={`relative inline-flex h-2 w-2 rounded-full ${isInvestigating ? 'bg-red-500' : 'bg-green-500'}`} />
                    </span>
                    <span className="text-xs font-medium">{isInvestigating ? 'Alert' : 'Live'}</span>
                  </div>
                </div>
                <ViewToggleGroup activeView={activeView} onViewChange={setActiveView} />
              </div>

              {/* Search bar */}
              <div className="flex h-9 w-full items-center gap-2 rounded-lg border border-oui-light-shade/40 bg-white/70 px-3 mt-4 dark:bg-white/10 focus-within:bg-white focus-within:dark:bg-white/20">
                <Search className="size-4 shrink-0 text-oui-dark-shade" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search updates..."
                  className="w-full bg-transparent text-sm text-oui-full-shade placeholder:text-oui-medium-shade focus:outline-none"
                />
              </div>

              {/* Content area */}
              <div className="w-full flex-1 overflow-hidden">
                {activeView === 'feed' && (
                  <FeedList items={filteredItems} isInvestigating={isInvestigating} insightsReady={insightsReady} />
                )}
                {activeView === 'applicationMap' && <ApplicationMapView isInvestigating={isInvestigating} />}
                {activeView === 'service' && <ServiceView isInvestigating={isInvestigating} />}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
