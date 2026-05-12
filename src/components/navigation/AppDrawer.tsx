import { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, FileText, GanttChart, LayoutGrid, LogOut, Menu, NotebookPen, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { CLIENT_CONFIG } from '../../config/CLIENT_CONFIG';

export type AppView = 'project-plan' | 'gantt' | 'baseball-cards' | 'call-log';

interface NavItem {
  id: AppView;
  label: string;
  icon: React.ElementType;
}

interface NavGroup {
  label: string;
  items: NavItem[];
  defaultOpen?: boolean;
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Engagement Manager',
    defaultOpen: true,
    items: [
      { id: 'project-plan',    label: 'Project Plan',   icon: FileText },
      { id: 'gantt',           label: 'Gantt Chart',    icon: GanttChart },
      { id: 'baseball-cards',  label: 'Baseball Cards', icon: LayoutGrid },
      { id: 'call-log',        label: 'Call Log',       icon: NotebookPen },
    ],
  },
];

interface AppDrawerProps {
  activeView: AppView;
  onViewChange: (v: AppView) => void;
}

export function AppDrawer({ activeView, onViewChange }: AppDrawerProps) {
  const { signOut, user } = useAuth();
  const [open, setOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    NAV_GROUPS.forEach(g => { init[g.label] = g.defaultOpen ?? true; });
    return init;
  });

  useEffect(() => {
    const onResize = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      if (!desktop) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const drawerVisible = open || isDesktop;
  const handleNavClick = (item: NavItem) => {
    onViewChange(item.id);
    if (!isDesktop) setOpen(false);
  };
  const toggleGroup = (label: string) => setOpenGroups(p => ({ ...p, [label]: !p[label] }));

  const accent = CLIENT_CONFIG.accentColor;

  return (
    <>
      {!isDesktop && (
        <button
          onClick={() => setOpen(!open)}
          className="fixed top-3.5 left-3.5 z-[1000] flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border-none text-white shadow-lg transition-all hover:scale-105"
          style={{ background: '#001A41' }}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      )}

      {open && !isDesktop && (
        <div
          className="fixed inset-0 z-[998]"
          style={{ background: 'rgba(0,26,65,0.45)' }}
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-[999] flex h-screen w-[280px] flex-col shadow-[4px_0_24px_rgba(0,0,0,0.3)] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          drawerVisible ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ background: 'linear-gradient(180deg,#001A41 0%,#00111F 100%)' }}
      >
        {/* Header */}
        <div className="border-b border-white/10 px-5 py-5">
          <div className="flex items-center gap-3">
            <div
              className="h-8 w-8 flex-shrink-0 rounded-md"
              style={{ background: accent }}
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white">
                {CLIENT_CONFIG.clientName}
              </p>
              <p className="truncate text-[10px] uppercase tracking-widest text-white/40">
                {CLIENT_CONFIG.appTitle}
              </p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="scrollbar-thin flex flex-1 flex-col overflow-y-auto py-3">
          {NAV_GROUPS.map(group => (
            <div key={group.label} className="mb-1">
              <button
                onClick={() => toggleGroup(group.label)}
                className="flex w-full items-center justify-between border-none bg-transparent px-5 py-2 text-left transition-colors hover:bg-white/5"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                  {group.label}
                </span>
                {openGroups[group.label]
                  ? <ChevronDown className="h-3 w-3 text-white/30" />
                  : <ChevronRight className="h-3 w-3 text-white/30" />}
              </button>
              {openGroups[group.label] && (
                <div className="mb-1">
                  {group.items.map(item => {
                    const Icon = item.icon;
                    const isActive = activeView === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item)}
                        className="flex w-full items-center gap-3 border-none bg-transparent px-5 py-3 text-left font-medium transition-all"
                        style={{
                          color: isActive ? accent : 'rgba(255,255,255,0.65)',
                          background: isActive ? `${accent}20` : 'transparent',
                          borderLeft: isActive ? `3px solid ${accent}` : '3px solid transparent',
                          paddingLeft: isActive ? 'calc(1.25rem - 3px)' : '1.25rem',
                          fontSize: '0.88rem',
                        }}
                        onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
                        onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                      >
                        <Icon className="h-[17px] w-[17px] flex-shrink-0" />
                        <span className="flex-1">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/10 px-5 py-3">
          {user?.email && (
            <p className="mb-2 truncate text-[11px] text-white/40">{user.email}</p>
          )}
          <button
            onClick={signOut}
            className="flex w-full items-center gap-3 rounded-md border-none bg-transparent px-2 py-2 text-left text-[0.85rem] text-white/50 transition-colors hover:text-red-400"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
          <p className="mt-3 text-[10px] text-white/25">{CLIENT_CONFIG.partnerName}</p>
        </div>
      </aside>

      {isDesktop && <div className="w-[280px] flex-shrink-0" />}
    </>
  );
}
