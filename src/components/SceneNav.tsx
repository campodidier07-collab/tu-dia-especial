import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SceneId } from '../config/birthday';

interface SceneNavProps {
  activeScene: SceneId;
  onSelectScene: (scene: SceneId) => void;
  hasVideo: boolean;
}

interface NavItem {
  id: SceneId;
  label: string;
}

/**
 * Responsive unlocked-scene navigation:
 * - Mobile (< 768px): compact neon hamburger button opening a collapsible drawer
 * - Tablet & Desktop (>= 768px): centered floating neon pill bar
 */
export function SceneNav({ activeScene, onSelectScene, hasVideo }: SceneNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  const items: NavItem[] = [
    { id: 'hero', label: 'Inicio' },
    { id: 'letter', label: 'Carta' },
    { id: 'memories', label: 'Recuerdos' },
    ...(hasVideo ? [{ id: 'video' as SceneId, label: 'Videos' }] : []),
    { id: 'wishes', label: 'Deseos' },
    { id: 'finale', label: 'Final' },
  ];

  useEffect(() => {
    setIsOpen(false);
  }, [activeScene]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleNavigate = (sceneId: SceneId) => {
    setIsOpen(false);
    if (sceneId !== activeScene) {
      onSelectScene(sceneId);
    }
  };

  return (
    <nav className="scene-nav" aria-label="Navegación entre secciones">
      <button
        type="button"
        className="scene-nav__toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="scene-nav-drawer"
        aria-label={isOpen ? 'Cerrar menú de secciones' : 'Abrir menú de secciones'}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen && (
        <>
          <div
            className="scene-nav__backdrop"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div id="scene-nav-drawer" className="scene-nav__drawer">
            {items.map((item) => {
              const isActive = item.id === activeScene;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`scene-nav__drawer-item ${isActive ? 'scene-nav__drawer-item--active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavigate(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </>
      )}

      <div className="scene-nav__bar">
        {items.map((item) => {
          const isActive = item.id === activeScene;
          return (
            <button
              key={item.id}
              type="button"
              className={`scene-nav__link ${isActive ? 'scene-nav__link--active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => handleNavigate(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
