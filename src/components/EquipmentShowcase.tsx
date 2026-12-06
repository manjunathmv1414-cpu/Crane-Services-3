import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Edit3, RotateCcw } from 'lucide-react';
import { DEFAULT_EQUIPMENT_SLOTS, EquipmentConfigSlot } from '../data/siteData';
import { AppLink } from '../lib/router';
import { IndustrialImage } from './IndustrialImage';

const STORAGE_KEY = 'kronverk_verified_fleet_slots_v1';

interface EquipmentShowcaseProps {
  standalone?: boolean;
}

export function EquipmentShowcase({ standalone = false }: EquipmentShowcaseProps) {
  const [slots, setSlots] = useState<EquipmentConfigSlot[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === DEFAULT_EQUIPMENT_SLOTS.length) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_EQUIPMENT_SLOTS;
  });

  const [selectedId, setSelectedId] = useState<string>(DEFAULT_EQUIPMENT_SLOTS[0].id);
  const [editing, setEditing] = useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slots));
    } catch {
      // Ignore storage errors
    }
  }, [slots]);

  const activeSlot = slots.find((s) => s.id === selectedId) || slots[0];

  const updateSlotField = (field: keyof EquipmentConfigSlot, value: string) => {
    setSlots((prev) =>
      prev.map((item) => (item.id === activeSlot.id ? { ...item, [field]: value } : item)),
    );
  };

  const resetDefaults = () => {
    setSlots(DEFAULT_EQUIPMENT_SLOTS);
    setEditing(false);
  };

  const specRows: { key: keyof EquipmentConfigSlot; label: string }[] = [
    { key: 'equipmentType', label: 'Equipment Type' },
    { key: 'model', label: 'Model' },
    { key: 'liftingCapacity', label: 'Lifting Capacity' },
    { key: 'operatingSpecifications', label: 'Operating Specifications' },
    { key: 'availability', label: 'Availability' },
    { key: 'applicationSuitability', label: 'Application Suitability' },
  ];

  return (
    <section
      id="equipment-capabilities"
      aria-labelledby="equipment-heading"
      className="relative text-white bg-gradient-to-b from-[#030712] via-[#1B1040] to-[#4C1D95] border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
        {/* Top Heading Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-[#DCED31] mb-4">
              <span>{standalone ? 'Fleet Catalogue' : '07'}</span>
              <span aria-hidden="true">/</span>
              <span>Equipment &amp; Operational Capabilities</span>
            </div>
            <h2
              id="equipment-heading"
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.04]"
            >
              THE RIGHT EQUIPMENT STARTS WITH THE RIGHT REQUIREMENT.
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="text-white/80 text-base leading-relaxed">
              Equipment suitability is determined by actual load weight, working radius, site access, and ground
              conditions—not guesswork. Verified fleet specifications can be entered and maintained directly in the
              technical fields below.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setEditing((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-colors ${
                  editing
                    ? 'bg-[#DCED31] text-[#030712] border-[#DCED31] font-semibold'
                    : 'bg-[#030712]/50 text-white border-white/25 hover:border-[#F7C800]'
                }`}
              >
                {editing ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Save Fleet Specifications</span>
                  </>
                ) : (
                  <>
                    <Edit3 className="w-3.5 h-3.5 text-[#F7C800]" aria-hidden="true" />
                    <span>Edit Verified Fleet Fields</span>
                  </>
                )}
              </button>

              {editing && (
                <button
                  type="button"
                  onClick={resetDefaults}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono uppercase tracking-wider text-white/75 hover:text-white border border-white/20"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Placeholders</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-white/20 bg-[#030712]/60 mb-8">
          {slots.map((slot, index) => {
            const active = slot.id === activeSlot.id;
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => setSelectedId(slot.id)}
                className={`p-5 text-left border-b md:border-b-0 md:border-r border-white/15 last:border-0 transition-colors ${
                  active ? 'bg-[#F7C800] text-[#030712]' : 'hover:bg-white/5 text-white'
                }`}
              >
                <div
                  className={`font-mono text-xs tabular-nums mb-1.5 ${
                    active ? 'text-[#030712]/70' : 'text-[#DCED31]'
                  }`}
                >
                  Category 0{index + 1}
                </div>
                <div className="font-display font-bold text-lg leading-snug">{slot.category}</div>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Visual + Technical Spec Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 5 Columns: Large Equipment Visual + Application Narrative */}
          <div className="lg:col-span-5 bg-[#030712]/80 border border-white/15 flex flex-col justify-between">
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              <IndustrialImage
                src={activeSlot.image}
                alt={activeSlot.imageAlt}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
                fallbackLabel={activeSlot.category}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/25 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DCED31] mb-1">
                  Operational Category
                </div>
                <h3 className="font-display font-bold text-2xl text-white">{activeSlot.category}</h3>
              </div>
            </div>

            <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                {activeSlot.applicationSummary}
              </p>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <p className="font-mono text-[11px] text-white/60 leading-relaxed">
                  Note: Fleet categories are displayed only as configurable catalogue templates until populated with
                  verified company equipment inventory.
                </p>
                <AppLink
                  to="/quote"
                  className="w-full inline-flex items-center justify-between bg-[#F7C800] hover:bg-[#DCED31] text-[#030712] font-display font-bold text-sm px-5 py-3.5 transition-colors"
                >
                  <span>Enquire About Equipment Suitability</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </AppLink>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Technical Specification Comparison Table (Editable Verified Fields) */}
          <div className="lg:col-span-7 bg-[#030712]/90 border border-white/20 flex flex-col justify-between">
            <div>
              <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between gap-4 bg-[#0A0D1C]">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#F7C800]">
                  Technical Specification Sheet
                </span>
                <span className="font-mono text-[11px] text-[#DCED31]">
                  {editing ? 'Editing Mode Active' : 'Verified Fleet Fields'}
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {specRows.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-6 py-4 items-center"
                  >
                    <div className="sm:col-span-4 font-mono text-xs uppercase tracking-wider text-white/60">
                      {row.label}
                    </div>
                    <div className="sm:col-span-8">
                      {editing ? (
                        <input
                          type="text"
                          value={activeSlot[row.key]}
                          onChange={(e) => updateSlotField(row.key, e.target.value)}
                          aria-label={row.label}
                          className="w-full bg-[#13182E] border border-[#DCED31]/70 px-3 py-2 text-sm text-white outline-none focus:border-[#F7C800]"
                        />
                      ) : (
                        <div className="text-sm sm:text-base text-white/90 font-medium leading-snug">
                          {activeSlot[row.key]}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6 py-4 border-t border-white/15 bg-[#0A0D1C] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-white/65">
                Need OEM load-chart confirmation for your exact pick radius?
              </span>
              {!standalone ? (
                <AppLink
                  to="/equipment"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#DCED31] hover:text-[#F7C800] transition-colors"
                >
                  <span>Open Full Equipment Matrix</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </AppLink>
              ) : (
                <AppLink
                  to="/contact"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#DCED31] hover:text-[#F7C800] transition-colors"
                >
                  <span>Discuss Fleet Availability</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </AppLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
