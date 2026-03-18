import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sun, Moon, Search, Plus, ArrowUp, Share2, Ellipsis, ChevronDown, Mic, AtSign, SquareSlash, ShieldAlert, Trash2, Download, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip';
import { OllyIcon } from '@/components/OllyIcon';
import { useTheme } from '@/contexts/ThemeContext';

const SECTIONS = [
  { id: 'tokens', label: 'Design Tokens' },
  { id: 'typography', label: 'Typography' },
  { id: 'spacing', label: 'Spacing' },
  { id: 'radius', label: 'Border Radius' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'inputs', label: 'Inputs' },
  { id: 'cards', label: 'Cards' },
  { id: 'tabs', label: 'Tabs' },
  { id: 'tooltips', label: 'Tooltips' },
  { id: 'badges', label: 'Badges & Pills' },
  { id: 'icons', label: 'Icons & Logo' },
  { id: 'toggles', label: 'Toggles' },
] as const;

type SectionId = typeof SECTIONS[number]['id'];

function TokenSwatch({ name, cssVar, colorName, className }: { name: string; cssVar: string; colorName?: string; className?: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`size-10 rounded-lg border border-white/10 ${className ?? ''}`} style={{ backgroundColor: `rgb(var(${cssVar}))` }} />
      <div>
        <div className="text-sm text-oui-full-shade">{name}</div>
        <div className="text-xs text-oui-dark-shade font-mono">{cssVar}</div>
        {colorName && <div className="text-[10px] text-oui-medium-shade">{colorName}</div>}
      </div>
    </div>
  );
}

function SectionWrapper({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-oui-full-shade border-b border-sky-300/70 dark:border-sky-900 pb-3">{title}</h2>
      {children}
    </div>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-oui-dark-shade uppercase tracking-wider">{title}</h3>
      {children}
    </div>
  );
}

/* ── Section: Typography ── */
function TypographySection() {
  return (
    <SectionWrapper title="Typography">
      <SubSection title="Font Family">
        <div className="space-y-3">
          <div>
            <span className="text-sm text-oui-dark-shade font-mono">--font-sans</span>
            <p className="text-lg text-oui-full-shade mt-1" style={{ fontFamily: 'var(--font-sans)' }}>Source Sans 3, ui-sans-serif, system-ui, sans-serif</p>
          </div>
          <div>
            <span className="text-sm text-oui-dark-shade font-mono">--font-mono</span>
            <p className="text-lg text-oui-full-shade mt-1 font-mono">Source Code Pro, ui-monospace, monospace</p>
          </div>
        </div>
      </SubSection>
      <SubSection title="Scale">
        <div className="space-y-4">
          {[
            { cls: 'text-4xl', label: '4xl — 36px', sample: 'What can I help you with today?' },
            { cls: 'text-3xl', label: '3xl — 30px', sample: 'Dashboard Overview' },
            { cls: 'text-2xl', label: '2xl — 24px', sample: 'Latest updates' },
            { cls: 'text-xl', label: 'xl — 20px', sample: 'Service Health' },
            { cls: 'text-lg', label: 'lg — 18px', sample: 'Payment Service' },
            { cls: 'text-base', label: 'base — 16px', sample: 'Here are the latest insights' },
            { cls: 'text-sm', label: 'sm — 14px', sample: 'New Conversation' },
            { cls: 'text-xs', label: 'xs — 12px', sample: 'otel-domain · os219' },
            { cls: 'text-[10px]', label: '10px', sample: 'Signal-to-noise: 0.002%' },
          ].map((t) => (
            <div key={t.cls} className="flex items-baseline gap-4">
              <span className="w-32 shrink-0 text-xs text-oui-medium-shade font-mono">{t.label}</span>
              <span className={`${t.cls} text-oui-full-shade`}>{t.sample}</span>
            </div>
          ))}
        </div>
      </SubSection>
      <SubSection title="Weights">
        <div className="space-y-3">
          {[
            { cls: 'font-normal', label: '400 — Normal' },
            { cls: 'font-medium', label: '500 — Medium' },
            { cls: 'font-semibold', label: '600 — Semibold' },
            { cls: 'font-bold', label: '700 — Bold' },
          ].map((w) => (
            <div key={w.cls} className="flex items-baseline gap-4">
              <span className="w-32 shrink-0 text-xs text-oui-medium-shade font-mono">{w.label}</span>
              <span className={`text-lg text-oui-full-shade ${w.cls}`}>The quick brown fox jumps over the lazy dog</span>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}

/* ── Section: Spacing ── */
function SpacingSection() {
  const spacings = [
    { name: 'px', value: '1px' },
    { name: '0.5', value: '2px' },
    { name: '1', value: '4px' },
    { name: '1.5', value: '6px' },
    { name: '2', value: '8px' },
    { name: '3', value: '12px' },
    { name: '4', value: '16px' },
    { name: '5', value: '20px' },
    { name: '6', value: '24px' },
    { name: '8', value: '32px' },
    { name: '10', value: '40px' },
    { name: '12', value: '48px' },
    { name: '16', value: '64px' },
  ];
  return (
    <SectionWrapper title="Spacing">
      <SubSection title="Scale">
        <div className="space-y-2">
          {spacings.map((s) => (
            <div key={s.name} className="flex items-center gap-4">
              <span className="w-16 shrink-0 text-xs text-oui-medium-shade font-mono text-right">{s.name}</span>
              <div className="h-4 rounded bg-oui-primary/60" style={{ width: s.value }} />
              <span className="text-xs text-oui-dark-shade">{s.value}</span>
            </div>
          ))}
        </div>
      </SubSection>
      <SubSection title="Common Usage">
        <div className="space-y-2 text-sm text-oui-dark-shade">
          <div className="flex gap-2"><span className="font-mono text-xs w-20 shrink-0">gap-0.5</span> Workspace list items</div>
          <div className="flex gap-2"><span className="font-mono text-xs w-20 shrink-0">gap-3</span> Button groups, header items</div>
          <div className="flex gap-2"><span className="font-mono text-xs w-20 shrink-0">gap-4</span> Section spacing</div>
          <div className="flex gap-2"><span className="font-mono text-xs w-20 shrink-0">gap-6</span> Panel sections</div>
          <div className="flex gap-2"><span className="font-mono text-xs w-20 shrink-0">p-2</span> Chat panel, compact padding</div>
          <div className="flex gap-2"><span className="font-mono text-xs w-20 shrink-0">p-4</span> Canvas pages, cards</div>
          <div className="flex gap-2"><span className="font-mono text-xs w-20 shrink-0">p-6</span> Panel content, olly container</div>
          <div className="flex gap-2"><span className="font-mono text-xs w-20 shrink-0">px-6</span> Insights container horizontal</div>
        </div>
      </SubSection>
    </SectionWrapper>
  );
}

/* ── Section: Border Radius ── */
function RadiusSection() {
  const radii = [
    { name: 'sm', var: 'calc(var(--radius) * 0.6)', desc: 'Small elements' },
    { name: 'md', var: 'calc(var(--radius) * 0.8)', desc: 'Buttons, inputs' },
    { name: 'lg', var: 'var(--radius)', desc: 'Cards, panels (default)' },
    { name: 'xl', var: 'calc(var(--radius) * 1.4)', desc: 'Chat input, containers' },
    { name: '2xl', var: 'calc(var(--radius) * 1.8)', desc: 'Large panels' },
    { name: 'full', var: '9999px', desc: 'Circular buttons, badges' },
  ];
  return (
    <SectionWrapper title="Border Radius">
      <SubSection title="Scale">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {radii.map((r) => (
            <div key={r.name} className="flex flex-col items-center gap-2">
              <div
                className="size-20 border-2 border-oui-primary/60 bg-oui-lightest-shade"
                style={{ borderRadius: r.var }}
              />
              <span className="text-sm font-medium text-oui-full-shade">rounded-{r.name}</span>
              <span className="text-[10px] text-oui-medium-shade font-mono">{r.var}</span>
              <span className="text-xs text-oui-dark-shade">{r.desc}</span>
            </div>
          ))}
        </div>
      </SubSection>
      <SubSection title="Base Radius Token">
        <div className="text-sm text-oui-dark-shade font-mono">--radius: 0.625rem (10px)</div>
      </SubSection>
    </SectionWrapper>
  );
}

/* ── Section: Design Tokens ── */
function TokensSection() {
  return (
    <SectionWrapper title="Design Tokens">
      <SubSection title="Brand Colors">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <TokenSwatch name="Primary" cssVar="--oui-primary" colorName="Light: sky-600 / Dark: sky-400" />
          <TokenSwatch name="Secondary" cssVar="--oui-secondary" colorName="Light: sky-700 / Dark: sky-300" />
          <TokenSwatch name="Accent" cssVar="--oui-accent" colorName="Light: rose-500 / Dark: rose-400" />
          <TokenSwatch name="Link" cssVar="--oui-link" colorName="Light: sky-500 / Dark: sky-400" />
        </div>
      </SubSection>
      <SubSection title="Semantic Colors">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <TokenSwatch name="Warning" cssVar="--oui-warning" colorName="Light: amber-500 / Dark: amber-300" />
          <TokenSwatch name="Danger" cssVar="--oui-danger" colorName="Light: red-600 / Dark: red-400" />
        </div>
      </SubSection>
      <SubSection title="Shade Scale">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <TokenSwatch name="Empty Shade" cssVar="--oui-empty-shade" colorName="Light: sky-50 / Dark: ~slate-950" />
          <TokenSwatch name="Lightest Shade" cssVar="--oui-lightest-shade" colorName="Light: sky-100 / Dark: ~slate-900" />
          <TokenSwatch name="Light Shade" cssVar="--oui-light-shade" colorName="Light: sky-200 / Dark: ~slate-800" />
          <TokenSwatch name="Medium Shade" cssVar="--oui-medium-shade" colorName="Light: sky-400 / Dark: sky-500" />
          <TokenSwatch name="Dark Shade" cssVar="--oui-dark-shade" colorName="Light: sky-700 / Dark: sky-300" />
          <TokenSwatch name="Darkest Shade" cssVar="--oui-darkest-shade" colorName="Light: sky-800 / Dark: sky-200" />
          <TokenSwatch name="Full Shade" cssVar="--oui-full-shade" colorName="Light: sky-900 / Dark: sky-100" />
        </div>
      </SubSection>
      <SubSection title="Surface Colors">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <TokenSwatch name="Page Background" cssVar="--oui-page-bg" colorName="Light: sky-50 / Dark: ~slate-950" />
          <TokenSwatch name="Ink" cssVar="--oui-ink" colorName="Light: sky-900 / Dark: sky-100" />
          <TokenSwatch name="Ghost" cssVar="--oui-ghost" colorName="Light: sky-50 / Dark: ~slate-950" />
        </div>
      </SubSection>
    </SectionWrapper>
  );
}

/* ── Section: Buttons ── */
function ButtonsSection() {
  return (
    <SectionWrapper title="Buttons">
      <SubSection title="Variants">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </SubSection>
      <SubSection title="Sizes">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="xs">Extra Small</Button>
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </div>
      </SubSection>
      <SubSection title="Icon Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="icon-xs"><Plus className="size-3" /></Button>
          <Button size="icon-sm"><Search className="size-3.5" /></Button>
          <Button size="icon"><ArrowUp className="size-4" /></Button>
          <Button size="icon-lg"><Download className="size-4" /></Button>
        </div>
      </SubSection>
      <SubSection title="With Icons">
        <div className="flex flex-wrap items-center gap-3">
          <Button><Plus className="size-4" /> Add New</Button>
          <Button variant="outline"><Share2 className="size-4" /> Share</Button>
          <Button variant="destructive"><Trash2 className="size-4" /> Delete</Button>
          <Button variant="ghost"><Ellipsis className="size-4" /> More</Button>
        </div>
      </SubSection>
      <SubSection title="States">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Enabled</Button>
          <Button disabled>Disabled</Button>
        </div>
      </SubSection>
      <SubSection title="App-Specific Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <button className="flex size-8 items-center justify-center rounded-full bg-oui-primary text-white transition-colors hover:opacity-80">
            <ArrowUp className="size-4" />
          </button>
          <button className="flex items-center justify-center rounded-lg p-2 bg-oui-primary text-white">
            <ShieldAlert className="size-4" />
          </button>
          <button className="flex items-center justify-center rounded-lg p-2 bg-oui-lightest-shade text-oui-dark-shade hover:bg-oui-light-shade">
            <ShieldAlert className="size-4" />
          </button>
        </div>
      </SubSection>
    </SectionWrapper>
  );
}

/* ── Section: Inputs ── */
function InputsSection() {
  return (
    <SectionWrapper title="Inputs">
      <SubSection title="Text Input">
        <div className="max-w-md space-y-4">
          <div className="flex h-10 w-full items-center gap-2 rounded-lg border border-oui-light-shade/40 bg-white/70 px-3 dark:bg-white/10 focus-within:bg-white focus-within:dark:bg-white/20">
            <Search className="size-4 shrink-0 text-oui-dark-shade" />
            <input type="text" placeholder="Search workspaces" className="w-full bg-transparent text-sm text-oui-full-shade placeholder:text-oui-medium-shade focus:outline-none" />
          </div>
        </div>
      </SubSection>
      <SubSection title="Chat Input (Collapsed)">
        <div className="max-w-lg">
          <div className="flex flex-col rounded-xl bg-white overflow-hidden border border-transparent focus-within:border-oui-primary/70 dark:bg-white/10">
            <textarea placeholder="Ask Olly anything. Type / for quick actions." rows={1} className="w-full resize-none border-0 bg-transparent px-4 pt-3 pb-3 text-sm text-oui-darkest-shade placeholder:text-slate-400 focus:outline-none h-10" />
          </div>
        </div>
      </SubSection>
      <SubSection title="Chat Input (Expanded)">
        <div className="max-w-lg">
          <div className="flex flex-col rounded-xl bg-white overflow-hidden border border-oui-primary/70 dark:bg-white/10">
            <textarea placeholder="Ask Olly anything. Type / for quick actions." rows={1} className="w-full resize-none border-0 bg-transparent px-4 pt-4 pb-2 text-sm text-oui-darkest-shade placeholder:text-slate-400 focus:outline-none h-[72px]" />
            <div className="flex items-center justify-between px-3 pb-3 pt-1">
              <div className="flex items-center gap-2">
                <button className="flex size-6 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-500"><Plus className="size-4" /></button>
                <button className="flex size-6 items-center justify-center text-slate-400"><AtSign className="size-4" /></button>
                <button className="flex size-6 items-center justify-center text-slate-400"><SquareSlash className="size-4" /></button>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex size-6 items-center justify-center text-slate-400"><Mic className="size-4" /></button>
                <button className="flex size-6 items-center justify-center rounded-full bg-oui-primary text-white"><ArrowUp className="size-4" /></button>
              </div>
            </div>
          </div>
        </div>
      </SubSection>
    </SectionWrapper>
  );
}

/* ── Section: Cards ── */
function CardsSection() {
  return (
    <SectionWrapper title="Cards">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Default Card</CardTitle>
            <CardDescription>A standard card component with header and content.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-oui-dark-shade">Card body content goes here.</p>
          </CardContent>
        </Card>
        <div className="border border-sky-300/70 dark:border-sky-900 rounded-xl px-6 py-4">
          <div className="text-sm font-medium text-oui-full-shade mb-2">Insights Container</div>
          <p className="text-xs text-oui-dark-shade">Used for the feed/insights area with sky borders.</p>
        </div>
        <div className="bg-white/5 backdrop-blur-md rounded-xl border border-white/10 p-4">
          <div className="text-sm font-medium text-oui-full-shade mb-2">Frosted Panel</div>
          <p className="text-xs text-oui-dark-shade">Used for the chat panel with frosted glass effect.</p>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ── Section: Tabs ── */
function TabsSection() {
  return (
    <SectionWrapper title="Tabs">
      <SubSection title="Default Tabs">
        <Tabs defaultValue="tab1" className="max-w-md">
          <TabsList>
            <TabsTrigger value="tab1">Overview</TabsTrigger>
            <TabsTrigger value="tab2">Logs</TabsTrigger>
            <TabsTrigger value="tab3">Traces</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1"><p className="text-sm text-oui-dark-shade pt-3">Overview content</p></TabsContent>
          <TabsContent value="tab2"><p className="text-sm text-oui-dark-shade pt-3">Logs content</p></TabsContent>
          <TabsContent value="tab3"><p className="text-sm text-oui-dark-shade pt-3">Traces content</p></TabsContent>
        </Tabs>
      </SubSection>
    </SectionWrapper>
  );
}

/* ── Section: Tooltips ── */
function TooltipsSection() {
  return (
    <SectionWrapper title="Tooltips">
      <TooltipProvider>
        <div className="flex flex-wrap items-center gap-4">
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>Hover me</TooltipTrigger>
            <TooltipContent>This is a tooltip</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button size="icon" />}><Bell className="size-4" /></TooltipTrigger>
            <TooltipContent>Notifications</TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    </SectionWrapper>
  );
}

/* ── Section: Badges & Pills ── */
function BadgesSection() {
  return (
    <SectionWrapper title="Badges & Pills">
      <SubSection title="Status Badges">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 h-8 rounded-full border border-green-400 bg-green-500/10 text-green-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 bg-green-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            <span className="text-sm font-medium">Live</span>
          </div>
          <div className="flex items-center gap-2 px-3 h-8 rounded-full border border-red-400 bg-red-500/10 text-red-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 bg-red-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
            </span>
            <span className="text-sm font-medium">Alert</span>
          </div>
        </div>
      </SubSection>
      <SubSection title="Suggestion Pills">
        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 rounded-full border border-sky-300/70 dark:border-sky-900 bg-white/60 px-3 py-2 text-xs text-oui-dark-shade hover:bg-white/80">
            Create alert
          </button>
          <button className="flex items-center gap-2 rounded-full border border-sky-300/70 dark:border-sky-900 bg-white/60 px-3 py-2 text-xs text-oui-dark-shade hover:bg-white/80">
            Why are error rates spiking
          </button>
          <button className="flex items-center gap-2 rounded-full border border-sky-300/70 dark:border-sky-900 bg-white/60 px-3 py-2 text-xs text-oui-dark-shade hover:bg-white/80">
            <div className="size-4" style={{ backgroundColor: 'rgb(var(--oui-primary))', WebkitMaskImage: 'url(./image/workspace.svg)', WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskImage: 'url(./image/workspace.svg)', maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center' }} />
            Start a new workspace
          </button>
        </div>
      </SubSection>
    </SectionWrapper>
  );
}

/* ── Section: Icons & Logo ── */
function IconsSection() {
  return (
    <SectionWrapper title="Icons & Logo">
      <SubSection title="Olly Logo">
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <OllyIcon size="large" />
            <span className="text-xs text-oui-dark-shade">Large (48px)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <OllyIcon size="medium" />
            <span className="text-xs text-oui-dark-shade">Medium (32px)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <OllyIcon size="small" />
            <span className="text-xs text-oui-dark-shade">Small (24px)</span>
          </div>
        </div>
      </SubSection>
      <SubSection title="Workspace Icon (Primary)">
        <div className="flex items-center gap-4">
          {[24, 20, 16].map((s) => (
            <div key={s} style={{ width: s, height: s, backgroundColor: 'rgb(var(--oui-primary))', WebkitMaskImage: 'url(./image/workspace.svg)', WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskImage: 'url(./image/workspace.svg)', maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center' }} />
          ))}
        </div>
      </SubSection>
      <SubSection title="Lucide Icons (Sample)">
        <div className="flex flex-wrap items-center gap-4">
          {[Search, Plus, ArrowUp, Share2, Ellipsis, ChevronDown, Mic, AtSign, SquareSlash, ShieldAlert, Trash2, Download, Bell, Sun, Moon].map((Icon, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <Icon className="size-5 text-oui-dark-shade" />
              <span className="text-[10px] text-oui-medium-shade">{Icon.displayName}</span>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}

/* ── Section: Toggles ── */
function TogglesSection() {
  const [active, setActive] = useState('feed');
  const [switchOn, setSwitchOn] = useState(true);
  return (
    <SectionWrapper title="Toggles">
      <SubSection title="View Toggle (Icon)">
        <div className="flex items-center rounded-lg overflow-hidden">
          {['feed', 'map', 'service'].map((id) => (
            <button key={id} onClick={() => setActive(id)} className={`flex items-center justify-center p-2 transition-colors ${active === id ? 'bg-oui-primary text-white' : 'bg-oui-lightest-shade text-oui-dark-shade hover:bg-oui-light-shade'}`}>
              <Search className="size-4" />
            </button>
          ))}
        </div>
      </SubSection>
      <SubSection title="Filter Toggle (Text)">
        <div className="flex h-8 items-center rounded-lg overflow-hidden">
          {['Public', 'My'].map((label) => (
            <button key={label} onClick={() => {}} className={`flex flex-1 items-center justify-center h-full px-6 text-xs font-medium transition-colors ${label === 'Public' ? 'bg-oui-primary text-white' : 'bg-oui-lightest-shade text-oui-dark-shade hover:bg-oui-light-shade'}`}>
              {label}
            </button>
          ))}
        </div>
      </SubSection>
      <SubSection title="Switch Toggle">
        <button type="button" role="switch" aria-checked={switchOn} onClick={() => setSwitchOn((v) => !v)} className={`relative inline-flex h-[18px] w-[32px] shrink-0 cursor-pointer rounded-full transition-colors ${switchOn ? 'bg-oui-primary' : 'bg-oui-light-shade'}`}>
          <span className={`pointer-events-none inline-block size-3.5 rounded-full shadow-sm transition-transform ${switchOn ? 'translate-x-[15px]' : 'translate-x-px'}`} style={{ marginTop: '2px', backgroundColor: '#fff' }} />
        </button>
      </SubSection>
    </SectionWrapper>
  );
}

/* ── Main Design System Page ── */
export function DesignSystemPage() {
  const { mode, toggleMode } = useTheme();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<SectionId>('tokens');

  const renderSection = () => {
    switch (activeSection) {
      case 'tokens': return <TokensSection />;
      case 'typography': return <TypographySection />;
      case 'spacing': return <SpacingSection />;
      case 'radius': return <RadiusSection />;
      case 'buttons': return <ButtonsSection />;
      case 'inputs': return <InputsSection />;
      case 'cards': return <CardsSection />;
      case 'tabs': return <TabsSection />;
      case 'tooltips': return <TooltipsSection />;
      case 'badges': return <BadgesSection />;
      case 'icons': return <IconsSection />;
      case 'toggles': return <TogglesSection />;
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar nav */}
      <nav className="flex h-full w-[220px] shrink-0 flex-col border-r border-sky-300/70 dark:border-sky-900 bg-white/50 dark:bg-white/5">
        <div className="flex items-center justify-between px-4 py-5 border-b border-sky-300/70 dark:border-sky-900">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <OllyIcon size="small" />
            <span className="text-sm font-semibold text-oui-full-shade">Design System</span>
          </button>
          <button onClick={toggleMode} className="flex size-7 items-center justify-center rounded-lg hover:bg-oui-lightest-shade transition-colors" aria-label="Toggle theme">
            {mode === 'dark' ? <Sun className="size-4 text-oui-dark-shade" /> : <Moon className="size-4 text-oui-dark-shade" />}
          </button>
        </div>
        <div className="flex flex-col gap-0.5 p-2 flex-1 overflow-y-auto">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={`flex items-center rounded-lg px-3 py-2 text-sm transition-colors text-left ${
                activeSection === s.id ? 'bg-oui-primary text-white' : 'text-oui-dark-shade hover:bg-oui-lightest-shade'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-[900px]">
          {renderSection()}
        </div>
      </main>
    </div>
  );
}
