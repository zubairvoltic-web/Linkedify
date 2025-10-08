import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

interface AccountProfile {
  id: number;
  name: string;
  contacts: number;
  image: string;
}

const accountsData: AccountProfile[] = [
  { id: 1, name: 'Sarah Johnson', contacts: 1234, image: 'https://i.pravatar.cc/104?img=1' },
  { id: 2, name: 'Michael Chen', contacts: 2847, image: 'https://i.pravatar.cc/104?img=2' },
  { id: 3, name: 'Emma Wilson', contacts: 892, image: 'https://i.pravatar.cc/104?img=3' },
  { id: 4, name: 'James Rodriguez', contacts: 3421, image: 'https://i.pravatar.cc/104?img=4' },
  { id: 5, name: 'Olivia Taylor', contacts: 1567, image: 'https://i.pravatar.cc/104?img=5' },
  { id: 6, name: 'Daniel Kim', contacts: 4289, image: 'https://i.pravatar.cc/104?img=6' },
  { id: 7, name: 'Sophia Martinez', contacts: 2134, image: 'https://i.pravatar.cc/104?img=7' },
  { id: 8, name: 'Sophia Martinez', contacts: 2134, image: 'https://i.pravatar.cc/104?img=7' }

];

const SPOTLIGHT_RADIUS = 300;
const GLOW_COLOR = '0, 117, 255';

const calculateSpotlightValues = (radius: number) => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75
});

const updateCardGlowProperties = (
  card: HTMLElement,
  mouseX: number,
  mouseY: number,
  glow: number,
  radius: number
) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty('--glow-x', `${relativeX}%`);
  card.style.setProperty('--glow-y', `${relativeY}%`);
  card.style.setProperty('--glow-intensity', glow.toString());
  card.style.setProperty('--glow-radius', `${radius}px`);
};

const GlobalSpotlight: React.FC<{
  containerRef: React.RefObject<HTMLDivElement | null>;
  spotlightRadius?: number;
  glowColor?: string;
}> = ({ containerRef, spotlightRadius = SPOTLIGHT_RADIUS, glowColor = GLOW_COLOR }) => {
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const isInsideSection = useRef(false);

  useEffect(() => {
    if (!containerRef?.current) return;

    const spotlight = document.createElement('div');
    spotlight.className = 'global-spotlight';
    spotlight.style.cssText = `
      position: fixed;
      width: 800px;
      height: 800px;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle,
        rgba(${glowColor}, 0.15) 0%,
        rgba(${glowColor}, 0.08) 15%,
        rgba(${glowColor}, 0.04) 25%,
        rgba(${glowColor}, 0.02) 40%,
        rgba(${glowColor}, 0.01) 65%,
        transparent 70%
      );
      z-index: 200;
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    `;
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;

    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current || !containerRef.current) return;

      const section = containerRef.current;
      const rect = section.getBoundingClientRect();
      const mouseInside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      isInsideSection.current = mouseInside;
      const cards = containerRef.current.querySelectorAll('.account-card');

      if (!mouseInside) {
        gsap.to(spotlightRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
        cards.forEach(card => {
          (card as HTMLElement).style.setProperty('--glow-intensity', '0');
        });
        return;
      }

      const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);
      let minDistance = Infinity;

      cards.forEach(card => {
        const cardElement = card as HTMLElement;
        const cardRect = cardElement.getBoundingClientRect();
        const centerX = cardRect.left + cardRect.width / 2;
        const centerY = cardRect.top + cardRect.height / 2;
        const distance =
          Math.hypot(e.clientX - centerX, e.clientY - centerY) -
          Math.max(cardRect.width, cardRect.height) / 2;
        const effectiveDistance = Math.max(0, distance);

        minDistance = Math.min(minDistance, effectiveDistance);

        let glowIntensity = 0;
        if (effectiveDistance <= proximity) {
          glowIntensity = 1;
        } else if (effectiveDistance <= fadeDistance) {
          glowIntensity = (fadeDistance - effectiveDistance) / (fadeDistance - proximity);
        }

        updateCardGlowProperties(cardElement, e.clientX, e.clientY, glowIntensity, spotlightRadius);
      });

      gsap.to(spotlightRef.current, {
        left: e.clientX,
        top: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      });

      const targetOpacity =
        minDistance <= proximity
          ? 0.8
          : minDistance <= fadeDistance
            ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8
            : 0;

      gsap.to(spotlightRef.current, {
        opacity: targetOpacity,
        duration: targetOpacity > 0 ? 0.2 : 0.5,
        ease: 'power2.out'
      });
    };

    const handleMouseLeave = () => {
      isInsideSection.current = false;
      containerRef.current?.querySelectorAll('.account-card').forEach(card => {
        (card as HTMLElement).style.setProperty('--glow-intensity', '0');
      });
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      spotlightRef.current?.parentNode?.removeChild(spotlightRef.current);
    };
  }, [containerRef, spotlightRadius, glowColor]);

  return null;
};

const AccountCard: React.FC<{ account: AccountProfile }> = ({ account }) => {
  return (
    <div
      className="account-card relative w-[271px] h-[291px] rounded-lg overflow-visible"
      style={{
        '--glow-x': '50%',
        '--glow-y': '50%',
        '--glow-intensity': '0',
        '--glow-radius': '200px'
      } as React.CSSProperties}
    >
      {/* Border glow effect - CRITICAL: Must be outside the card content */}
      <div
        className="card-border-glow absolute pointer-events-none z-10 transition-opacity duration-300"
        style={{
          inset: '-2px',
          padding: '2px',
          borderRadius: '8px',
          background: `radial-gradient(var(--glow-radius) circle at var(--glow-x) var(--glow-y),
            rgba(${GLOW_COLOR}, calc(var(--glow-intensity) * 0.8)) 0%,
            rgba(${GLOW_COLOR}, calc(var(--glow-intensity) * 0.4)) 30%,
            transparent 60%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude'
        }}
      />

      {/* Card background */}
      <div className="relative w-full h-full bg-[#1F1F29] rounded-lg border border-[#2a2a35] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(46,24,78,0.4),0_0_30px_rgba(132,0,255,0.2)]">
        <div className="flex flex-col items-center justify-center h-full px-[14px] gap-5">
          {/* Profile Picture */}
          <img
            src={account.image}
            alt={account.name}
            className="w-[104px] h-[104px] rounded-full object-cover border-2 border-[#2a2a35] transition-all duration-300"
          />

          {/* Name */}
          <h3 className="text-[25.6px] font-semibold leading-[100%] text-center text-white">
            {account.name}
          </h3>

          {/* Contacts Count */}
          <p className="text-[18px] font-normal leading-[100%] text-center text-gray-400">
            {account.contacts.toLocaleString()} contacts
          </p>

          {/* View Profile Link */}
          <div className="flex items-center gap-[5px] cursor-pointer group/link">
            <span className="text-[18px] font-medium leading-[100%] text-center text-white transition-colors">
              View profile
            </span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className="text-purple-400 group-hover/link:text-purple-300 group-hover/link:translate-x-1 transition-all"
            >
              <path
                d="M7.5 15L12.5 10L7.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

const AccountsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="w-full min-h-screen bg-[#0a0a0f] py-20 px-4">
      <GlobalSpotlight containerRef={containerRef} />

      <div className="max-w-7xl mx-auto" ref={containerRef}>
        {/* Heading */}
        <h2 className="text-[48px] font-medium leading-[50px] text-center text-white mb-[60px]">
          Meet Our Top Accounts
        </h2>

        {/* Accounts Grid */}
        <div className="flex flex-wrap justify-center gap-[39px]">
          {accountsData.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AccountsSection;