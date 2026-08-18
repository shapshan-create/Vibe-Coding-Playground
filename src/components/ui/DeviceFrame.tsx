import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export type DeviceType = 'desktop' | 'tablet' | 'mobile';

interface DeviceFrameProps {
  children: ReactNode;
  device: DeviceType;
  className?: string;
}

export function DeviceFrame({ children, device, className }: DeviceFrameProps) {
  const widths = {
    desktop: 'w-full max-w-4xl h-[450px]',
    tablet: 'w-[640px] h-[500px]',
    mobile: 'w-[320px] h-[550px]',
  };

  return (
    <div
      className={cn(
        "flex flex-col bg-surface border border-border/30 rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 ease-in-out mx-auto",
        widths[device],
        className
      )}
    >
      {/* OS window controls */}
      <div className="flex items-center justify-between px-4 py-3 bg-bg/50 border-b border-border/10 select-none">
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] inline-block" />
          <span className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] inline-block" />
          <span className="w-3.5 h-3.5 rounded-full bg-[#27C93F] inline-block" />
        </div>
        <div className="text-[10px] md:text-xs text-text-secondary font-mono bg-bg/80 px-3 py-1 rounded-md border border-border/10 max-w-[200px] truncate">
          {device === 'desktop' ? 'localhost:3000' : device === 'tablet' ? 'tablet.vibe' : 'mobile.vibe'}
        </div>
        <div className="w-12" />
      </div>

      {/* Frame content */}
      <div className="flex-1 overflow-auto bg-bg p-4">
        {children}
      </div>
    </div>
  );
}
export default DeviceFrame;
