import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { gsap } from 'gsap';

export type PillNavItem = {
  label: string;
  href: string;
  ariaLabel?: string;
};

export interface PillNavProps {
  logo: string;
  logoAlt?: string;
  items: PillNavItem[];
  activeHref?: string;
  className?: string;
  ease?: string;
  baseColor?: string;
  pillColor?: string;
  hoveredPillTextColor?: string;
  pillTextColor?: string;
  onMobileMenuClick?: () => void;
  initialLoadAnimation?: boolean;
}

const PillNav: React.FC<PillNavProps> = ({
  logo,
  logoAlt = 'Logo',
  items,
  activeHref,
  className = '',
  ease = 'power2.out',
  baseColor = '#fff',
  pillColor = '#060010',
  hoveredPillTextColor = '#060010',
  pillTextColor,
  onMobileMenuClick,
  initialLoadAnimation = true
}) => {
  const resolvedPillTextColor = pillTextColor ?? baseColor;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  
  const circleRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const tlRefs = useRef<Array<gsap.core.Timeline | null>>([]);
  const activeTweenRefs = useRef<Array<gsap.core.Tween | null>>([]);
  const logoImgRef = useRef<HTMLImageElement | null>(null);
  const logoTweenRef = useRef<gsap.core.Tween | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const navItemsRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | HTMLElement | null>(null);
  const resizeTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const layoutRequestRef = useRef<number | undefined>(undefined);

  // Memoize CSS variables
  const cssVars = useMemo(() => ({
    ['--base']: baseColor,
    ['--pill-bg']: pillColor,
    ['--hover-text']: hoveredPillTextColor,
    ['--pill-text']: resolvedPillTextColor,
    ['--nav-h']: '42px',
    ['--logo']: '36px',
    ['--pill-pad-x']: '18px',
    ['--pill-gap']: '3px'
  } as React.CSSProperties), [baseColor, pillColor, hoveredPillTextColor, resolvedPillTextColor]);

  // Optimized layout function with RAF
  const layout = useCallback(() => {
    if (layoutRequestRef.current) {
      cancelAnimationFrame(layoutRequestRef.current);
    }

    layoutRequestRef.current = requestAnimationFrame(() => {
      circleRefs.current.forEach((circle, index) => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement as HTMLElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;
        
        // Optimized circle calculations
        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        // Batch DOM updates
        circle.style.cssText = `
          width: ${D}px;
          height: ${D}px;
          bottom: -${delta}px;
          will-change: transform;
        `;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`,
          force3D: true
        });

        const label = pill.querySelector<HTMLElement>('.pill-label');
        const hoverLabel = pill.querySelector<HTMLElement>('.pill-label-hover');

        if (label) {
          gsap.set(label, { y: 0, force3D: true });
        }
        
        if (hoverLabel) {
          gsap.set(hoverLabel, { y: h + 12, opacity: 0, force3D: true });
        }

        // Kill existing timeline
        if (tlRefs.current[index]) {
          tlRefs.current[index]?.kill();
        }

        // Create optimized timeline - smooth like wind
        const tl = gsap.timeline({ 
          paused: true,
          defaults: { ease: 'power1.out', force3D: true }
        });

        tl.to(circle, { 
          scale: 1.2, 
          xPercent: -50, 
          duration: 0.6,
          overwrite: 'auto'
        }, 0);

        if (label) {
          tl.to(label, { 
            y: -(h + 8), 
            duration: 0.6,
            overwrite: 'auto'
          }, 0);
        }

        if (hoverLabel) {
          tl.fromTo(hoverLabel, 
            { y: h + 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, overwrite: 'auto' },
            0
          );
        }

        tlRefs.current[index] = tl;
      });

      setIsInitialized(true);
    });
  }, [ease]);

  // Initialize
  useEffect(() => {
    // Initial layout
    layout();

    // Debounced resize with RAF
    const handleResize = () => {
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
      resizeTimeoutRef.current = setTimeout(() => {
        layout();
      }, 200);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Font loading
    if (document.fonts) {
      document.fonts.ready.then(() => {
        requestAnimationFrame(layout);
      }).catch(() => {});
    }

    // Mobile menu setup
    const menu = mobileMenuRef.current;
    if (menu) {
      gsap.set(menu, { 
        visibility: 'hidden', 
        opacity: 0, 
        y: -10,
        force3D: true
      });
    }

    // Initial load animation - smooth like wind
    if (initialLoadAnimation) {
      const logo = logoRef.current;
      const navItems = navItemsRef.current;

      if (logo) {
        gsap.fromTo(logo, 
          { scale: 0.8, opacity: 0 },
          { 
            scale: 1, 
            opacity: 1, 
            duration: 1.2, 
            ease: 'power1.out',
            force3D: true 
          }
        );
      }

      if (navItems) {
        gsap.fromTo(navItems,
          { opacity: 0, x: -30, scale: 0.95 },
          { 
            opacity: 1, 
            x: 0, 
            scale: 1,
            duration: 1.4, 
            delay: 0.2, 
            ease: 'power1.out',
            force3D: true 
          }
        );
      }
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeTimeoutRef.current) clearTimeout(resizeTimeoutRef.current);
      if (layoutRequestRef.current) cancelAnimationFrame(layoutRequestRef.current);
      
      // Cleanup all animations
      tlRefs.current.forEach(tl => tl?.kill());
      activeTweenRefs.current.forEach(tw => tw?.kill());
      logoTweenRef.current?.kill();
    };
  }, [ease, initialLoadAnimation, layout]);

  // Optimized hover handlers - smooth like wind
  const handleEnter = useCallback((i: number) => {
    if (!isInitialized) return;
    
    const tl = tlRefs.current[i];
    if (!tl) return;
    
    if (activeTweenRefs.current[i]) {
      activeTweenRefs.current[i]?.kill();
    }
    
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), {
      duration: 0.5,
      ease: 'power1.out',
      overwrite: 'auto'
    });
  }, [isInitialized]);

  const handleLeave = useCallback((i: number) => {
    if (!isInitialized) return;
    
    const tl = tlRefs.current[i];
    if (!tl) return;
    
    if (activeTweenRefs.current[i]) {
      activeTweenRefs.current[i]?.kill();
    }
    
    activeTweenRefs.current[i] = tl.tweenTo(0, {
      duration: 0.4,
      ease: 'power1.out',
      overwrite: 'auto'
    });
  }, [isInitialized]);

  const handleLogoEnter = useCallback(() => {
    const img = logoImgRef.current;
    if (!img) return;
    
    if (logoTweenRef.current) {
      logoTweenRef.current.kill();
    }
    
    logoTweenRef.current = gsap.to(img, {
      rotation: 360,
      duration: 0.8,
      ease: 'power1.out',
      force3D: true,
      overwrite: true
    });
  }, []);

  const toggleMobileMenu = useCallback(() => {
    const newState = !isMobileMenuOpen;
    setIsMobileMenuOpen(newState);

    const hamburger = hamburgerRef.current;
    const menu = mobileMenuRef.current;

    if (hamburger) {
      const lines = hamburger.querySelectorAll('.hamburger-line');
      if (newState) {
        gsap.to(lines[0], { rotation: 45, y: 3, duration: 0.25, ease: 'power2.out' });
        gsap.to(lines[1], { rotation: -45, y: -3, duration: 0.25, ease: 'power2.out' });
      } else {
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.25, ease: 'power2.out' });
        gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.25, ease: 'power2.out' });
      }
    }

    if (menu) {
      if (newState) {
        gsap.set(menu, { visibility: 'visible' });
        gsap.fromTo(menu,
          { opacity: 0, y: -10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out',
            force3D: true
          }
        );
      } else {
        gsap.to(menu, {
          opacity: 0,
          y: -10,
          duration: 0.2,
          ease: 'power2.in',
          force3D: true,
          onComplete: () => {
            gsap.set(menu, { visibility: 'hidden' });
          }
        });
      }
    }

    onMobileMenuClick?.();
  }, [isMobileMenuOpen, onMobileMenuClick]);

  return (
    <div className="absolute top-[1em] z-[1000] w-full left-0 md:w-auto md:left-auto" style={{ contain: 'layout style' }}>
      <nav
        className={`w-full md:w-max flex items-center justify-between md:justify-start box-border px-4 md:px-0 ${className}`}
        aria-label="Primary"
        style={cssVars}
      >
        <a
          href={items?.[0]?.href || '#'}
          aria-label="Home"
          onMouseEnter={handleLogoEnter}
          role="menuitem"
          ref={el => {
            logoRef.current = el as any;
          }}
          className="rounded-full p-2 inline-flex items-center justify-center overflow-hidden transform-gpu"
          style={{
            width: 'var(--nav-h)',
            height: 'var(--nav-h)',
            background: 'var(--base, #000)',
            willChange: 'transform'
          }}
        >
          <img 
            src={logo} 
            alt={logoAlt} 
            ref={logoImgRef} 
            className="w-full h-full object-cover block"
            style={{ willChange: 'transform' }}
          />
        </a>
        

        <div
          ref={navItemsRef}
          className="relative items-center rounded-full hidden md:flex ml-6"
          style={{
            height: 'var(--nav-h)',
            background: 'var(--base, #000)',
            willChange: 'opacity, transform'
          }}
        >
          <ul
            role="menubar"
            className="list-none flex items-stretch m-0 p-[3px] h-full"
            style={{ gap: 'var(--pill-gap)' }}
          >
            {items.map((item, i) => {
              const isActive = activeHref === item.href;

              const pillStyle: React.CSSProperties = {
                background: 'var(--pill-bg, #fff)',
                color: 'var(--pill-text, var(--base, #000))',
                paddingLeft: 'var(--pill-pad-x)',
                paddingRight: 'var(--pill-pad-x)',
                willChange: 'transform, opacity'
              };

              return (
                <li key={item.href} role="none" className="flex h-full">
                  <a
                    role="menuitem"
                    href={item.href}
                    className="relative overflow-hidden inline-flex items-center justify-center h-full no-underline rounded-full box-border font-semibold text-[16px] leading-[0] uppercase tracking-[0.2px] whitespace-nowrap cursor-pointer px-0 transform-gpu"
                    style={pillStyle}
                    aria-label={item.ariaLabel || item.label}
                    onMouseEnter={() => handleEnter(i)}
                    onMouseLeave={() => handleLeave(i)}
                  >
                    <span
                      className="hover-circle absolute left-1/2 bottom-0 rounded-full z-[1] block pointer-events-none transform-gpu"
                      style={{
                        background: 'var(--base, #000)',
                        willChange: 'transform'
                      }}
                      aria-hidden="true"
                      ref={el => {
                        circleRefs.current[i] = el;
                      }}
                    />
                    <span className="label-stack relative inline-block leading-[1] z-[2]">
                      <span
                        className="pill-label relative z-[2] inline-block leading-[1] transform-gpu"
                        style={{ willChange: 'transform' }}
                      >
                        {item.label}
                      </span>
                      <span
                        className="pill-label-hover absolute left-0 top-0 z-[3] inline-block transform-gpu"
                        style={{
                          color: 'var(--hover-text, #fff)',
                          willChange: 'transform, opacity'
                        }}
                        aria-hidden="true"
                      >
                        {item.label}
                      </span>
                    </span>
                    {isActive && (
                      <span
                        className="absolute left-1/2 -bottom-[6px] -translate-x-1/2 w-3 h-3 rounded-full z-[4]"
                        style={{ background: 'var(--base, #000)' }}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          ref={hamburgerRef}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          className="md:hidden rounded-full border-0 flex flex-col items-center justify-center gap-1 cursor-pointer p-0 relative transform-gpu"
          style={{
            width: 'var(--nav-h)',
            height: 'var(--nav-h)',
            background: 'var(--base, #000)',
            willChange: 'transform'
          }}
        >
          <span
            className="hamburger-line w-4 h-0.5 rounded origin-center transform-gpu"
            style={{ 
              background: 'var(--pill-bg, #fff)',
              willChange: 'transform'
            }}
          />
          <span
            className="hamburger-line w-4 h-0.5 rounded origin-center transform-gpu"
            style={{ 
              background: 'var(--pill-bg, #fff)',
              willChange: 'transform'
            }}
          />
        </button>
      </nav>

      <div
        ref={mobileMenuRef}
        className="md:hidden absolute top-[3em] left-4 right-4 rounded-[27px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] z-[998] origin-top transform-gpu"
        style={{
          ...cssVars,
          background: 'var(--base, #f0f0f0)',
          willChange: 'transform, opacity'
        }}
      >
        <ul className="list-none m-0 p-[3px] flex flex-col gap-[3px]">
          {items.map(item => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block py-3 px-4 text-[16px] font-medium rounded-[50px] transition-all duration-150 ease-out transform-gpu"
                style={{
                  background: 'var(--pill-bg, #fff)',
                  color: 'var(--pill-text, #fff)',
                  willChange: 'transform, background-color'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--base)';
                  e.currentTarget.style.color = 'var(--hover-text, #fff)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--pill-bg, #fff)';
                  e.currentTarget.style.color = 'var(--pill-text, #fff)';
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PillNav;
