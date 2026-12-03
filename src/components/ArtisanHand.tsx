import React from 'react';

interface ArtisanHandProps {
  className?: string;
}

/**
 * Real female hand cutout wearing traditional embroidered sleeve & gold bangle,
 * entering from the left to cradle and present the New Noghor jar in Scene 3.
 */
export const ArtisanHand: React.FC<ArtisanHandProps> = ({ className = '' }) => {
  return (
    <img
      src="/assets/cutouts/female_hand_presenting.png"
      alt="Female hand presenting a jar of New Noghor homemade pickle"
      referrerPolicy="no-referrer"
      className={`pointer-events-none select-none w-full h-auto object-contain drop-shadow-[0_20px_32px_rgba(44,29,19,0.22)] ${className}`}
    />
  );
};
