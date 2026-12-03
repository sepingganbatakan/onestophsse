import { AppView } from '../../types/request';

interface StickyHeaderProps {
  activeView: AppView;
  onChangeView: (view: AppView) => void;
  pendingCount: number;
}

export function StickyHeader({ activeView, onChangeView, pendingCount }: StickyHeaderProps) {
  return (
    <header className="sticky-header">
      <div className="header-inner">
        <div className="brand-mark">
          <div className="brand-logo-bars" aria-hidden="true">
            <span className="brand-bar brand-bar-red" />
            <span className="brand-bar brand-bar-green" />
            <span className="brand-bar brand-bar-blue" />
          </div>
          <h1 className="brand-title">OneStopHSSE</h1>
        </div>

        <nav className="nav-pills" aria-label="Navigasi utama">
          <button
            type="button"
            className={`nav-pill ${activeView === 'form' ? 'active' : ''}`}
            onClick={() => onChangeView('form')}
          >
            Ajukan
          </button>
          <button
            type="button"
            className={`nav-pill ${activeView === 'status' ? 'active' : ''}`}
            onClick={() => onChangeView('status')}
          >
            Status
          </button>
          <button
            type="button"
            className={`nav-pill ${activeView === 'admin' ? 'active' : ''}`}
            onClick={() => onChangeView('admin')}
          >
            Admin
            {pendingCount > 0 && <span className="nav-badge">{pendingCount}</span>}
          </button>
        </nav>
      </div>
    </header>
  );
}
