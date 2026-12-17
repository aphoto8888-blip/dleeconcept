import React from 'react';
import { ConceptTreatment } from '../data/profileData';

interface ConceptVisualBoardProps {
  concept: ConceptTreatment;
  compact?: boolean;
}

/**
 * Art-directed SVG/CSS visual treatment board used for concept reference cards
 * when no custom Facebook/local photograph is attached to that concept yet.
 */
export const ConceptVisualBoard: React.FC<ConceptVisualBoardProps> = ({ concept, compact = false }) => {
  const palette = concept.colorPalette;
  const c0 = palette[0]?.hex || '#0B0B0E';
  const c1 = palette[1]?.hex || '#2E2B27';
  const c2 = palette[2]?.hex || '#E5A93C';
  const c3 = palette[3]?.hex || '#EDE3D5';

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{
        background: `radial-gradient(circle at 72% 28%, ${c2}33 0%, ${c1}55 38%, ${c0} 82%)`,
      }}
    >
      {/* Subtle cinema viewfinder corner ticks */}
      <div className="absolute inset-4 pointer-events-none opacity-45">
        <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/60" />
        <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/60" />
        <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/60" />
        <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/60" />
      </div>

      {/* Style-specific custom lighting & framing illustration */}
      <svg
        viewBox="0 0 400 260"
        className="w-full h-full object-cover opacity-80"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`glow-${concept.id}`} cx="65%" cy="32%" r="55%">
            <stop offset="0%" stopColor={c2} stopOpacity="0.45" />
            <stop offset="60%" stopColor={c1} stopOpacity="0.18" />
            <stop offset="100%" stopColor={c0} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="260" fill={`url(#glow-${concept.id})`} />

        {concept.visualStyle === 'tungsten-portrait' && (
          <g stroke={c3} strokeWidth="0.9" fill="none" opacity="0.6">
            <circle cx="248" cy="96" r="54" strokeDasharray="3 4" />
            <circle cx="248" cy="96" r="88" opacity="0.35" />
            <path d="M135 245 C142 182, 185 152, 238 152 C288 152, 326 185, 336 245" stroke={c2} strokeWidth="1.2" />
            <ellipse cx="238" cy="108" rx="34" ry="44" stroke={c3} />
            <line x1="60" y1="45" x2="205" y2="105" stroke={c2} strokeDasharray="2 3" opacity="0.7" />
          </g>
        )}

        {concept.visualStyle === 'cinema-widescreen' && (
          <g stroke={c3} strokeWidth="0.9" fill="none" opacity="0.65">
            <rect x="28" y="42" width="344" height="148" stroke={c3} opacity="0.45" />
            <line x1="28" y1="91" x2="372" y2="91" stroke={c3} opacity="0.18" />
            <line x1="28" y1="141" x2="372" y2="141" stroke={c3} opacity="0.18" />
            <line x1="142" y1="42" x2="142" y2="190" stroke={c3} opacity="0.18" />
            <line x1="258" y1="42" x2="258" y2="190" stroke={c3} opacity="0.18" />
            <path d="M40 164 Q145 96, 224 134 T360 98" stroke={c2} strokeWidth="1.4" />
            <circle cx="258" cy="116" r="18" stroke={c2} />
          </g>
        )}

        {concept.visualStyle === 'monochrome-editorial' && (
          <g stroke={c3} strokeWidth="0.9" fill="none" opacity="0.65">
            <rect x="112" y="28" width="176" height="204" opacity="0.4" />
            <line x1="112" y1="28" x2="288" y2="232" opacity="0.2" />
            <circle cx="200" cy="118" r="56" stroke={c3} />
            <circle cx="200" cy="118" r="24" stroke={c2} strokeDasharray="2 3" />
            <rect x="150" y="182" width="100" height="1" fill={c3} />
          </g>
        )}

        {concept.visualStyle === 'brand-commercial' && (
          <g stroke={c3} strokeWidth="0.9" fill="none" opacity="0.65">
            <polygon points="200,38 310,196 90,196" stroke={c2} opacity="0.6" />
            <rect x="154" y="96" width="92" height="114" rx="2" stroke={c3} />
            <circle cx="268" cy="76" r="26" stroke={c2} strokeDasharray="3 3" />
          </g>
        )}

        {concept.visualStyle === 'documentary-event' && (
          <g stroke={c3} strokeWidth="0.9" fill="none" opacity="0.65">
            <path d="M55 210 L175 44 L295 210" stroke={c2} opacity="0.55" />
            <path d="M125 210 L235 54 L345 210" stroke={c3} opacity="0.35" />
            <circle cx="175" cy="44" r="6" fill={c2} />
            <circle cx="235" cy="54" r="5" fill={c3} />
            <line x1="40" y1="180" x2="360" y2="180" stroke={c3} opacity="0.28" />
          </g>
        )}

        {concept.visualStyle === 'academy-workshop' && (
          <g stroke={c3} strokeWidth="0.9" fill="none" opacity="0.65">
            <rect x="64" y="54" width="120" height="84" rx="2" stroke={c3} />
            <rect x="216" y="54" width="120" height="84" rx="2" stroke={c2} />
            <line x1="184" y1="96" x2="216" y2="96" stroke={c2} strokeDasharray="3 2" />
            <path d="M90 184 L310 184" stroke={c3} opacity="0.4" />
            <circle cx="124" cy="96" r="20" stroke={c3} />
            <polygon points="266,80 294,96 266,112" stroke={c2} />
          </g>
        )}
      </svg>

      {/* Top right technical spec readout */}
      {!compact && (
        <div className="absolute top-6 right-6 text-right font-mono text-[11px] tracking-wider text-white/70 tabular-nums">
          <div>{concept.cameraSpec.aspect}</div>
          <div className="text-[#E5A93C] mt-0.5">{concept.cameraSpec.colorTemp}</div>
        </div>
      )}

      {/* Color grading palette swatch strip */}
      <div className="absolute top-6 left-6 flex items-center gap-1.5">
        {palette.map((swatch) => (
          <span
            key={swatch.hex}
            title={`${swatch.name} (${swatch.hex})`}
            className="w-4 h-4 rounded-sm border border-white/25 block"
            style={{ backgroundColor: swatch.hex }}
          />
        ))}
      </div>
    </div>
  );
};
