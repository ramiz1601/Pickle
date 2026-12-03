import React from 'react';
import { PickleVariant, PRODUCTS } from '../data/brandData';

interface PickleJarProps {
  variant?: PickleVariant;
  className?: string;
  showShadow?: boolean;
}

/**
 * Renders the real New Noghor pickle jar photograph with transparent background
 * and a realistic grounded contact shadow.
 */
export const PickleJar: React.FC<PickleJarProps> = ({
  variant = 'garlic',
  className = 'w-44 sm:w-52 md:w-56',
  showShadow = true,
}) => {
  const product = PRODUCTS.find((p) => p.id === variant) ?? PRODUCTS[0];

  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      <img
        src={product.jarImage}
        alt={`New Noghor ${product.name} (${product.urduName})`}
        referrerPolicy="no-referrer"
        className="relative z-10 w-full h-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.34)]"
      />
      {showShadow && (
        <div
          aria-hidden="true"
          className="-mt-3 w-[68%] h-4 rounded-full bg-black/35 blur-md pointer-events-none"
        />
      )}
    </div>
  );
};
