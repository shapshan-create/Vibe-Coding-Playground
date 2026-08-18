import { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { DeviceFrame } from '../ui/DeviceFrame';
import type { DeviceType } from '../ui/DeviceFrame';
import { Monitor, Tablet, Smartphone } from 'lucide-react';

export function ResponsiveShowcase() {
  const [device, setDevice] = useState<DeviceType>('desktop');

  const buttons = [
    { type: 'desktop' as DeviceType, label: 'Desktop', icon: <Monitor className="w-4 h-4" /> },
    { type: 'tablet' as DeviceType, label: 'Tablet', icon: <Tablet className="w-4 h-4" /> },
    { type: 'mobile' as DeviceType, label: 'Mobile', icon: <Smartphone className="w-4 h-4" /> },
  ];

  return (
    <section id="responsive" className="py-20 px-6 bg-surface/30 border-t border-border/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge="Responsive"
          title="Viewport Adaptation"
          description="Click viewport toggles to see the layout adjust dynamically with Framer Motion spring-based container morphing."
        />

        {/* Viewport controls */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {buttons.map((btn) => (
            <button
              key={btn.type}
              onClick={() => setDevice(btn.type)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-semibold border transition-all duration-300 ${
                device === btn.type
                  ? 'bg-accent-primary border-accent-primary text-white shadow-lg shadow-accent-primary/20'
                  : 'bg-bg border-border/30 text-text-secondary hover:border-accent-primary/40 hover:text-text-primary'
              }`}
            >
              {btn.icon}
              {btn.label}
            </button>
          ))}
        </div>

        {/* Frame preview area */}
        <div className="relative p-6 bg-bg/50 border border-border/15 rounded-3xl overflow-hidden min-h-[500px] flex items-center justify-center transition-colors duration-300">
          <DeviceFrame device={device}>
            <div className="flex flex-col gap-6">
              {/* Header inside frame */}
              <div className="flex items-center justify-between border-b border-border/20 pb-4">
                <span className="font-bold text-sm text-text-primary">AdaptApp</span>
                <div className="flex gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent-primary" />
                  <span className="w-2 h-2 rounded-full bg-accent-secondary" />
                </div>
              </div>

              {/* Main content inside frame */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div className="p-4 bg-surface border border-border/25 rounded-xl transition-colors duration-300">
                  <div className="w-6 h-6 rounded-md bg-accent-primary/10 flex items-center justify-center mb-3">
                    <span className="w-2 h-2 rounded-full bg-accent-primary" />
                  </div>
                  <h4 className="font-bold text-xs text-text-primary mb-1">Flex Grid</h4>
                  <p className="text-[10px] text-text-secondary leading-normal">
                    Re-orders columns dynamically from 3 to 1.
                  </p>
                </div>

                <div className="p-4 bg-surface border border-border/25 rounded-xl transition-colors duration-300">
                  <div className="w-6 h-6 rounded-md bg-accent-secondary/10 flex items-center justify-center mb-3">
                    <span className="w-2 h-2 rounded-full bg-accent-secondary" />
                  </div>
                  <h4 className="font-bold text-xs text-text-primary mb-1">Scale Factor</h4>
                  <p className="text-[10px] text-text-secondary leading-normal">
                    Typography scales fluidly with media breaks.
                  </p>
                </div>

                <div className="p-4 bg-surface border border-border/25 rounded-xl sm:col-span-2 md:col-span-1 transition-colors duration-300">
                  <div className="w-6 h-6 rounded-md bg-accent-tertiary/10 flex items-center justify-center mb-3">
                    <span className="w-2 h-2 rounded-full bg-accent-tertiary" />
                  </div>
                  <h4 className="font-bold text-xs text-text-primary mb-1">Auto Layout</h4>
                  <p className="text-[10px] text-text-secondary leading-normal">
                    Paddings and margins adapt to available space.
                  </p>
                </div>
              </div>

              {/* Secondary content inside frame */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-accent-primary/5 to-accent-secondary/5 border border-accent-primary/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-2">
                <div>
                  <h4 className="font-bold text-xs text-text-primary mb-1">Fluid Container</h4>
                  <p className="text-[10px] text-text-secondary">
                    Flex-wrap allows this banner layout to stack on mobile viewports.
                  </p>
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-accent-primary text-[10px] font-bold text-white hover:opacity-90 self-stretch md:self-auto text-center">
                  Action
                </button>
              </div>
            </div>
          </DeviceFrame>
        </div>
      </div>
    </section>
  );
}
export default ResponsiveShowcase;
