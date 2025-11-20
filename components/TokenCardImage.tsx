
import React, { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { EyeOffIcon, StarIcon, ChartIcon, BoltIcon } from './Icons';
import { Card } from './ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
interface TokenCardImageProps {
  name: string;
  ticker: string;
  image: string;
}

export const TokenCardImage = React.memo<TokenCardImageProps>(({ name, ticker, image }) => {
  const [showPreview, setShowPreview] = useState(false);
  const [previewCoords, setPreviewCoords] = useState({ top: 0, left: 0 });
  const imgRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (imgRef.current) {
      const rect = imgRef.current.getBoundingClientRect();
      const isRightSide = rect.left > window.innerWidth / 2;
      
      setPreviewCoords({
        top: rect.top, 
        left: isRightSide ? rect.left - 270 : rect.right + 12 
      });
      setShowPreview(true);
    }
  };

  const handleMouseLeave = () => {
    setShowPreview(false);
  };

  const imageUrl = `https://api.dicebear.com/7.x/shapes/svg?seed=${ticker}&backgroundColor=${image.replace('#','')}`;

  return (
    <>
      <div 
          ref={imgRef}
          className="relative shrink-0 group/image"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
      >
        <div className="w-16 h-16 rounded-lg overflow-hidden transition-all duration-200 group-hover/image:ring-2 group-hover/image:ring-primary group-hover/image:ring-offset-2 group-hover/image:ring-offset-card" style={{ backgroundColor: image }}>
            <img 
                src={imageUrl} 
                alt={`${name} token icon`}
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-80"
            />
        </div>
        
        {/* Hover Overlay Icons */}
        <div className="absolute top-0 left-0 bottom-0 w-7 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2 opacity-0 group-hover/image:opacity-100 transition-opacity duration-200 rounded-l-lg z-10 border-r border-white/10">
            <button aria-label="Hide token" className="text-muted-foreground hover:text-white transition-colors p-0.5">
                  
                <EyeOffIcon size={12} />
            </button>
            <button aria-label="Add to favorites" className="text-muted-foreground hover:text-white transition-colors p-0.5">
                <StarIcon size={12} />
            </button>
            <button aria-label="View chart" className="text-muted-foreground hover:text-white transition-colors p-0.5">
                <ChartIcon size={12} />
            </button>
        </div>

        <div className="absolute -bottom-1.5 -right-1.5 bg-secondary rounded-full p-0.5 border border-card z-20">
            <BoltIcon size={12} className="text-yellow-500 fill-yellow-500" />
        </div>
      </div>

      {/* Large Image Preview Portal */}
      {showPreview && createPortal(
        <div 
            className="fixed z-[100] pointer-events-none animate-in fade-in zoom-in-95 duration-100"
            style={{ top: previewCoords.top, left: previewCoords.left }}
        >
            <Card className="w-64 h-64 rounded-xl border-border shadow-2xl overflow-hidden p-1 bg-popover">
                <div className="w-full h-full rounded-lg overflow-hidden relative" style={{ backgroundColor: image }}>
                    <img 
                        src={imageUrl} 
                        alt=""
                        width={256}
                        height={256}
                        className="w-full h-full object-cover"
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                     <div className="absolute bottom-3 left-3 right-3 text-white">
                         <p className="text-lg font-bold drop-shadow-md">{name}</p>
                         <p className="text-xs opacity-80 font-mono">{ticker}</p>
                     </div>
                </div>
            </Card>
        </div>,
        document.body
      )}
    </>
  );
});

TokenCardImage.displayName = 'TokenCardImage';
