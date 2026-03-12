import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { OllyStateProvider } from '@/contexts/OllyStateContext';
import { WorkspaceProvider } from '@/contexts/WorkspaceContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { HomePage } from '@/pages/HomePage';
import { WorkspacePage } from '@/pages/WorkspacePage';
import { Toaster } from '@/components/ui/sonner';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';

function App() {
  return (
    <HashRouter>
      <ThemeProvider>
        <OllyStateProvider>
          <WorkspaceProvider>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/workspace/:workspaceId" element={<WorkspacePage />} />
              <Route path="/investigate" element={<HomePage investigatingOverride />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Toaster />
            <ThemeSwitcher />
          </WorkspaceProvider>
        </OllyStateProvider>
      </ThemeProvider>
    </HashRouter>
  );
}

export default App;
