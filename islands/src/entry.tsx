import { Component, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { NotebookLMCBT } from './components/NotebookLMCBT';
import './styles/cbt.css';

interface BoundaryState {
  hasError: boolean;
}

class IslandErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <p role="alert">Unable to load this interactive module. Reload the page to try again.</p>;
    }
    return this.props.children;
  }
}

const ISLANDS: Record<string, () => ReactNode> = {
  'notebooklm-cbt': () => <NotebookLMCBT />,
};

document.querySelectorAll<HTMLElement>('[data-island]').forEach((el) => {
  const name = el.getAttribute('data-island');
  if (!name || !ISLANDS[name]) return;
  createRoot(el).render(<IslandErrorBoundary>{ISLANDS[name]()}</IslandErrorBoundary>);
});
