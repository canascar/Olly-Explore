import { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  SquareTerminal,
  Keyboard,
  Info,
  Sun,
  Moon,
  Search,
  PanelRightClose,
  PanelLeftClose,
  ChevronDown,
  PlusCircle,
  LayoutDashboard,
  Newspaper,
} from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { useOllyState } from '@/contexts/OllyStateContext';
import { useTheme } from '@/contexts/ThemeContext';
import { OllyIcon } from '@/components/OllyIcon';
import { Button } from '@/components/ui/button';
import type { Workspace } from '@/types';

const WORKSPACE_TYPE_ICONS: Record<string, { svg: string; alt: string }> = {
  observability: { svg: './image/obv.svg', alt: 'Observability' },
  security: { svg: './image/security.svg', alt: 'Security' },
  search: { svg: './image/search.svg', alt: 'Search' },
  default: { svg: './image/workspace.svg', alt: 'Workspace' },
};

const WORKSPACE_COLORS = [
  'rgb(var(--oui-primary))', 'rgb(var(--oui-primary))', 'rgb(var(--oui-primary))',
  'rgb(var(--oui-primary))', 'rgb(var(--oui-primary))', 'rgb(var(--oui-primary))',
  'rgb(var(--oui-primary))', 'rgb(var(--oui-primary))', 'rgb(var(--oui-primary))',
  'rgb(var(--oui-primary))',
];

function hashName(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function getWorkspaceType(workspace: Workspace) {
  const type = workspace.dataSources[0]?.type ?? 'default';
  const icon = WORKSPACE_TYPE_ICONS[type] ?? WORKSPACE_TYPE_ICONS.default;
  const color = WORKSPACE_COLORS[hashName(workspace.name) % WORKSPACE_COLORS.length];
  return { ...icon, color };
}

interface LeftNavProps {
  mode: 'expanded' | 'collapsed';
  onWorkspaceClick: (workspaceId: string) => void;
  onHomeClick?: () => void;
  onOllyIconClick?: () => void;
  onExpandClick?: () => void;
  onCollapseClick?: () => void;
  showHomeButton?: boolean;
  isInvestigating?: boolean;
  logoOverride?: string;
  animate?: boolean;
  className?: string;
  chatCollapsed?: boolean;
}

export function LeftNav({
  mode,
  onWorkspaceClick,
  onHomeClick,
  onOllyIconClick,
  onExpandClick,
  onCollapseClick,
  showHomeButton = true,
  isInvestigating: isInvestigatingProp,
  logoOverride,
  animate = false,
  className = '',
  chatCollapsed = false,
}: LeftNavProps) {
  const { workspaces } = useWorkspace();
  const { state: ollyState } = useOllyState();

  const isInvestigating = isInvestigatingProp ?? ollyState === 'investigating';

  // Track which content to show — delayed so animation plays before swap
  const [displayMode, setDisplayMode] = useState(mode);
  const initialWidth = mode === 'expanded' ? 280 : (animate ? 280 : 48);
  const [animatingWidth, setAnimatingWidth] = useState(initialWidth);

  useEffect(() => {
    if (animate) {
      // Kick off the entry animation on next frame
      const frame = requestAnimationFrame(() => {
        setAnimatingWidth(mode === 'expanded' ? 280 : 48);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  useEffect(() => {
    // Start width animation immediately
    setAnimatingWidth(mode === 'expanded' ? 280 : 48);

    // Swap content partway through the animation for a smooth feel
    const timer = setTimeout(() => {
      setDisplayMode(mode);
    }, 150);
    return () => clearTimeout(timer);
  }, [mode]);

  const isExpanded = mode === 'expanded';

  return (
    <div
      className={`group relative z-30 flex h-full shrink-0 flex-col bg-white/50 transition-[width] duration-300 ease-in-out ${className}`}
      style={{ width: animatingWidth }}
    >
      {/* Floating collapse button — right edge, visible on hover (expanded only) */}
      {isExpanded && onCollapseClick && (
        <button
          onClick={onCollapseClick}
          className="absolute right-0 top-9 z-50 flex size-8 translate-x-1/2 items-center justify-center rounded-lg bg-white shadow-md opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer hover:bg-slate-50"
          aria-label="Collapse navigation"
        >
          <PanelLeftClose className="size-3.5 text-oui-dark-shade" />
        </button>
      )}

      <div className="flex-1 min-h-0 overflow-hidden">
      {displayMode === 'collapsed' ? (
        <CollapsedNav
          allWorkspaces={workspaces}
          onWorkspaceClick={onWorkspaceClick}
          onHomeClick={onHomeClick}
          onOllyIconClick={onOllyIconClick}
          onExpandClick={onExpandClick}
          showHomeButton={showHomeButton}
          isInvestigating={isInvestigating}
          logoOverride={logoOverride}
          animate={false}
          className=""
          chatCollapsed={chatCollapsed}
        />
      ) : (
        <ExpandedNav
          allWorkspaces={workspaces}
          isInvestigating={isInvestigating}
          onWorkspaceClick={onWorkspaceClick}
          animate={false}
          className=""
        />
      )}
      </div>

      <UtilityBar collapsed={displayMode === 'collapsed'} />
    </div>
  );
}

/* ── Expanded mode (Home page) ── */

function ExpandedNav({
  allWorkspaces,
  onWorkspaceClick,
  className,
}: {
  allWorkspaces: Workspace[];
  isInvestigating: boolean;
  onWorkspaceClick: (id: string) => void;
  animate: boolean;
  className: string;
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [recentsOpen, setRecentsOpen] = useState(true);
  const [workspacesOpen, setWorkspacesOpen] = useState(false);

  const recentWorkspaces = useMemo(() => {
    const my = allWorkspaces.filter((ws) => ws.privacy === 'private');
    if (!search.trim()) return my;
    const q = search.toLowerCase();
    return my.filter((ws) => ws.name.toLowerCase().includes(q));
  }, [allWorkspaces, search]);

  const publicWorkspaces = useMemo(() => {
    const pub = allWorkspaces.filter((ws) => ws.privacy === 'public');
    if (!search.trim()) return pub;
    const q = search.toLowerCase();
    return pub.filter((ws) => ws.name.toLowerCase().includes(q));
  }, [allWorkspaces, search]);

  return (
      <nav
        data-testid="left-nav"
        data-mode="expanded"
        className={`flex h-full w-full flex-col items-center justify-between overflow-hidden pt-6 ${className}`}
      >
        <div className="flex w-full flex-1 min-h-0 flex-col items-center gap-3 px-4">
          <button className="flex w-full items-center shrink-0 cursor-pointer px-1" onClick={() => navigate('/')}>
            <span className="text-lg font-normal leading-none">
              <span className="text-[#003B5C] dark:text-[#7dd3fc]">Open</span><span className="text-[#005EB8] dark:text-[#38bdf8]">Search</span>
            </span>
          </button>

        {/* Menu links */}
        <div className="w-full flex flex-col gap-0.5">
          <button onClick={() => navigate('/')} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-oui-full-shade transition-colors hover:bg-oui-light-shade/40">
            <PlusCircle className="size-4 shrink-0 text-oui-dark-shade" />
            New chat
          </button>
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-oui-full-shade transition-colors hover:bg-oui-light-shade/40">
            <Search className="size-4 shrink-0 text-oui-dark-shade" />
            Search
          </button>
          <button onClick={() => navigate('/')} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${location.pathname === '/' ? 'bg-oui-primary/10 text-oui-primary font-medium' : 'text-oui-full-shade hover:bg-oui-light-shade/40'}`}>
            <LayoutDashboard className={`size-4 shrink-0 ${location.pathname === '/' ? 'text-oui-primary' : 'text-oui-dark-shade'}`} />
            Workspaces
          </button>
          <button onClick={() => navigate('/latest-updates')} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${location.pathname === '/latest-updates' ? 'bg-oui-primary/10 text-oui-primary font-medium' : 'text-oui-full-shade hover:bg-oui-light-shade/40'}`}>
            <Newspaper className={`size-4 shrink-0 ${location.pathname === '/latest-updates' ? 'text-oui-primary' : 'text-oui-dark-shade'}`} />
            Latest updates
          </button>
        </div>

        {/* Collapsible Recents section */}
        <div className="w-full flex flex-col gap-1 shrink-0">
          <button
            onClick={() => setRecentsOpen((v) => !v)}
            className="flex w-full items-center justify-between px-1 py-1 text-xs font-medium text-oui-dark-shade hover:text-oui-full-shade transition-colors"
            aria-expanded={recentsOpen}
          >
            <span>Recents</span>
            <ChevronDown className={`size-3.5 transition-transform duration-200 ${recentsOpen ? '' : '-rotate-90'}`} />
          </button>
          {recentsOpen && (
            <div className="flex flex-col gap-0.5">
              {recentWorkspaces.map((ws) => {
                const wsType = getWorkspaceType(ws);
                return (
                  <button
                    key={ws.id}
                    data-testid={`workspace-item-${ws.id}`}
                    onClick={() => onWorkspaceClick(ws.id)}
                    className="flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-oui-light-shade/40 dark:hover:bg-oui-light-shade/40"
                  >
                    <div
                      className="size-6 shrink-0"
                      style={{
                        backgroundColor: wsType.color,
                        WebkitMaskImage: `url(${wsType.svg})`,
                        WebkitMaskSize: 'contain',
                        WebkitMaskRepeat: 'no-repeat',
                        WebkitMaskPosition: 'center',
                        maskImage: `url(${wsType.svg})`,
                        maskSize: 'contain',
                        maskRepeat: 'no-repeat',
                        maskPosition: 'center',
                      }}
                      role="img"
                      aria-label={wsType.alt}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-normal text-oui-full-shade">{ws.name}</div>
                      <div className="text-xs text-oui-dark-shade">
                        {ws.dataSources[0]?.name ?? 'Workspace'}
                      </div>
                    </div>
                  </button>
                );
              })}
              {recentWorkspaces.length === 0 && (
                <div className="py-2 text-center text-xs text-oui-medium-shade">No recent workspaces</div>
              )}
            </div>
          )}
        </div>

        {/* Collapsible Workspaces section */}
        <div className="w-full flex flex-col gap-1 min-h-0">
          <button
            onClick={() => setWorkspacesOpen((v) => !v)}
            className="flex w-full items-center justify-between px-1 py-1 text-xs font-medium text-oui-dark-shade hover:text-oui-full-shade transition-colors"
            aria-expanded={workspacesOpen}
          >
            <span>Workspaces</span>
            <ChevronDown className={`size-3.5 transition-transform duration-200 ${workspacesOpen ? '' : '-rotate-90'}`} />
          </button>
          {workspacesOpen && (
            <div className="w-full flex-1 min-h-0 overflow-y-auto scrollbar-none">
              {/* Search bar */}
              <div className="flex h-8 w-full items-center gap-2 rounded-lg border border-oui-light-shade/40 bg-white/70 px-3 shrink-0 mb-1 dark:bg-white/10 focus-within:bg-white focus-within:dark:bg-white/20">
                <Search className="size-4 shrink-0 text-oui-dark-shade" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search workspaces"
                  className="w-full bg-transparent text-xs text-oui-full-shade placeholder:text-oui-medium-shade focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-0.5">
                {publicWorkspaces.map((ws) => {
                  const wsType = getWorkspaceType(ws);
                  return (
                    <button
                      key={ws.id}
                      data-testid={`workspace-item-${ws.id}`}
                      onClick={() => onWorkspaceClick(ws.id)}
                      className="flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-oui-light-shade/40 dark:hover:bg-oui-light-shade/40"
                    >
                      <div
                        className="size-6 shrink-0"
                        style={{
                          backgroundColor: wsType.color,
                          WebkitMaskImage: `url(${wsType.svg})`,
                          WebkitMaskSize: 'contain',
                          WebkitMaskRepeat: 'no-repeat',
                          WebkitMaskPosition: 'center',
                          maskImage: `url(${wsType.svg})`,
                          maskSize: 'contain',
                          maskRepeat: 'no-repeat',
                          maskPosition: 'center',
                        }}
                        role="img"
                        aria-label={wsType.alt}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-normal text-oui-full-shade">{ws.name}</div>
                        <div className="text-xs text-oui-dark-shade">
                          {ws.dataSources[0]?.name ?? 'Workspace'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

/* ── Collapsed mode (Workspace page) ── */

function CollapsedNav({
  allWorkspaces,
  onWorkspaceClick,
  onHomeClick: _onHomeClick,
  onOllyIconClick,
  onExpandClick,
  showHomeButton: _showHomeButton = true,
  isInvestigating,
  logoOverride,
  className,
  chatCollapsed = false,
}: {
  allWorkspaces: Workspace[];
  onWorkspaceClick: (id: string) => void;
  onHomeClick?: () => void;
  onOllyIconClick?: () => void;
  onExpandClick?: () => void;
  showHomeButton?: boolean;
  isInvestigating: boolean;
  logoOverride?: string;
  animate: boolean;
  className: string;
  chatCollapsed?: boolean;
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [filter, setFilter] = useState<'public' | 'my'>('public');
  const [search, setSearch] = useState('');
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close popover on outside click
  useEffect(() => {
    if (!popoverOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (
        popoverRef.current && !popoverRef.current.contains(e.target as Node) &&
        triggerRef.current && !triggerRef.current.contains(e.target as Node)
      ) {
        setPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [popoverOpen]);

  const filteredWorkspaces = useMemo(() => {
    const byPrivacy = allWorkspaces.filter((ws) =>
      filter === 'public' ? ws.privacy === 'public' : ws.privacy === 'private'
    );
    if (!search.trim()) return byPrivacy;
    const q = search.toLowerCase();
    return byPrivacy.filter((ws) => ws.name.toLowerCase().includes(q));
  }, [allWorkspaces, filter, search]);

  return (
    <nav
      data-testid="left-nav"
      data-mode="collapsed"
      className={`flex h-full w-full flex-col items-center justify-between overflow-hidden ${className}`}
    >
      {/* Top section */}
      <div className="flex flex-col items-center gap-4 px-3 py-6">
        {onExpandClick ? (
          <button
            onClick={onExpandClick}
            className="flex size-6 items-center justify-center"
            aria-label="Expand navigation"
          >
            <PanelRightClose className="size-4 text-oui-dark-shade" />
          </button>
        ) : (
          <button
            onClick={onOllyIconClick}
            className={`flex size-6 items-center p-[3px] transition-opacity duration-300 ${chatCollapsed ? 'opacity-100' : 'opacity-0'}`}
            aria-label="Olly"
          >
            <OllyIcon size="small" logoSrc={logoOverride ?? (isInvestigating ? './image/Logo-v2.svg' : undefined)} />
          </button>
        )}

        {/* Menu icons */}
        <div className="flex flex-col items-center gap-3">
          <button onClick={() => navigate('/')} className="flex size-6 items-center justify-center text-oui-dark-shade hover:text-oui-full-shade transition-colors" aria-label="New chat">
            <PlusCircle className="size-4" />
          </button>
          <button className="flex size-6 items-center justify-center text-oui-dark-shade hover:text-oui-full-shade transition-colors" aria-label="Search">
            <Search className="size-4" />
          </button>
          <button
            ref={triggerRef}
            onClick={() => setPopoverOpen((v) => !v)}
            className={`flex size-7 items-center justify-center rounded-md transition-colors ${location.pathname === '/' ? 'bg-oui-primary/10 text-oui-primary' : 'text-oui-dark-shade hover:text-oui-full-shade'}`}
            aria-label="Workspaces"
          >
            <LayoutDashboard className="size-4" />
          </button>
          <button onClick={() => navigate('/latest-updates')} className={`flex size-7 items-center justify-center rounded-md transition-colors ${location.pathname === '/latest-updates' ? 'bg-oui-primary/10 text-oui-primary' : 'text-oui-dark-shade hover:text-oui-full-shade'}`} aria-label="Latest updates">
            <Newspaper className="size-4" />
          </button>
        </div>

        {/* Workspace popover */}
        {popoverOpen && createPortal(
          <div
            ref={popoverRef}
            className="fixed z-50 flex w-[280px] flex-col gap-3 rounded-lg bg-white/60 backdrop-blur-md p-3 shadow-lg ring-1 ring-black/10"
            style={{
              top: triggerRef.current?.getBoundingClientRect().top ?? 0,
              left: (triggerRef.current?.getBoundingClientRect().right ?? 0) + 12,
            }}
          >
            {/* Search */}
            <div className="flex h-8 items-center gap-2 rounded-lg border border-oui-light-shade/40 bg-white/70 px-3 dark:bg-white/10 focus-within:bg-white focus-within:dark:bg-white/20">
              <Search className="size-4 shrink-0 text-oui-dark-shade" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search workspaces"
                className="w-full bg-transparent text-xs text-oui-full-shade placeholder:text-oui-medium-shade focus:outline-none"
              />
            </div>

            {/* Public / My toggle */}
            <div className="flex h-8 items-center rounded-lg overflow-hidden">
              <button
                onClick={() => setFilter('public')}
                className={`flex flex-1 items-center justify-center h-full text-xs font-medium transition-colors ${
                  filter === 'public' ? 'bg-oui-primary text-white' : 'bg-oui-lightest-shade text-oui-dark-shade hover:bg-oui-light-shade'
                }`}
              >
                Public
              </button>
              <button
                onClick={() => setFilter('my')}
                className={`flex flex-1 items-center justify-center h-full text-xs font-medium transition-colors ${
                  filter === 'my' ? 'bg-oui-primary text-white' : 'bg-oui-lightest-shade text-oui-dark-shade hover:bg-oui-light-shade'
                }`}
              >
                My
              </button>
            </div>

            {/* Workspace list */}
            <div className="max-h-[320px] overflow-y-auto scrollbar-none flex flex-col gap-0.5">
              {filteredWorkspaces.map((ws) => {
                const wsType = getWorkspaceType(ws);
                return (
                  <button
                    key={ws.id}
                    onClick={() => { onWorkspaceClick(ws.id); setPopoverOpen(false); }}
                    className="flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-oui-light-shade/40 dark:hover:bg-oui-light-shade/40"
                  >
                    <div
                      className="size-6 shrink-0"
                      style={{
                        backgroundColor: wsType.color,
                        WebkitMaskImage: `url(${wsType.svg})`,
                        WebkitMaskSize: 'contain',
                        WebkitMaskRepeat: 'no-repeat',
                        WebkitMaskPosition: 'center',
                        maskImage: `url(${wsType.svg})`,
                        maskSize: 'contain',
                        maskRepeat: 'no-repeat',
                        maskPosition: 'center',
                      }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-normal text-oui-full-shade">{ws.name}</div>
                      <div className="text-xs text-oui-dark-shade">
                        {ws.dataSources[0]?.name ?? 'Workspace'}
                      </div>
                    </div>
                  </button>
                );
              })}
              {filteredWorkspaces.length === 0 && (
                <div className="py-4 text-center text-xs text-oui-medium-shade">No workspaces found</div>
              )}
            </div>
          </div>,
          document.body
        )}
      </div>
    </nav>
  );
}

/* ── Shared sub-components ── */

function UtilityBar({ collapsed = false }: { collapsed?: boolean }) {
  const { mode, toggleMode } = useTheme();
  const navigate = useNavigate();

  // 5 icons × 24px + 4 dividers × 1px + gaps
  // Collapsed: single column, tall. Expanded: single row, short.
  const items = [
    <Button key="theme" variant="ghost" size="icon-sm" aria-label="Toggle theme" className="size-6 shrink-0" onClick={toggleMode}>
      {mode === 'dark' ? <Sun className="size-4 text-oui-dark-shade" /> : <Moon className="size-4 text-oui-dark-shade" />}
    </Button>,
    <Button key="devtools" variant="ghost" size="icon-sm" aria-label="Dev Tools" className="size-6 shrink-0">
      <SquareTerminal className="size-4 text-oui-dark-shade" />
    </Button>,
    <Button key="keyboard" variant="ghost" size="icon-sm" aria-label="Keyboard Shortcuts" className="size-6 shrink-0">
      <Keyboard className="size-4 text-oui-dark-shade" />
    </Button>,
    <Button key="design" variant="ghost" size="icon-sm" aria-label="Design System" className="size-6 shrink-0" onClick={() => navigate('/design-system')}>
      <Info className="size-4 text-oui-dark-shade" />
    </Button>,
    <div
      key="avatar"
      className="flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-500 text-xs font-medium text-white"
      aria-label="User"
    >
      J
    </div>,
  ];

  return (
    <div
      className="flex flex-wrap items-center justify-center content-center gap-3 border-t border-sky-300/70 dark:border-sky-900 overflow-hidden transition-all duration-300 ease-in-out"
      style={{
        height: collapsed ? 220 : 48,
        padding: collapsed ? '16px 8px' : '12px 16px',
      }}
    >
      {items.map((item, i) => (
        <>{item}{!collapsed && i < items.length - 1 && <div key={`div-${i}`} className="h-4 w-px bg-oui-light-shade/40 shrink-0" />}</>
      ))}
    </div>
  );
}
