import React from 'react';
import {
  Trees,
  Car,
  Waves,
  Zap,
  ArrowUpDown,
  ShieldCheck,
  Dumbbell,
  Droplets,
  Baby,
  Wrench,
  LampFloor,
  Check,
  Building,
  Video,
  Footprints,
  Sun,
  Trophy,
  Sparkles,
  Gamepad2,
  Plug,
  Trash2,
  Recycle,
  Wifi,
  HeartPulse,
  Users,
  Bike,
  Tv,
  Milk,
  Route,
  Coffee,
  BookOpen,
  Laptop,
  Utensils,
  Landmark,
  ShoppingBag,
  Flower2,
  Armchair,
  PartyPopper,
} from 'lucide-react';

function getAmenityIcon(name) {
  const lower = (name || '').toLowerCase();
  if (lower.includes('cafeteria') || lower.includes('cafe') || lower.includes('coffee')) return Coffee;
  if (lower.includes('diary') || lower.includes('dairy') || lower.includes('milk')) return Milk;
  if (lower.includes('road')) return Route;
  if (lower.includes('sewer')) return Recycle;
  if (lower.includes('wifi') || lower.includes('wi-fi') || lower.includes('internet')) return Wifi;
  if (lower.includes('health') || lower.includes('medical') || lower.includes('clinic') || lower.includes('pharmacy')) return HeartPulse;
  if (lower.includes('community') || lower.includes('kitty') || lower.includes('senior') || lower.includes('reception') || lower.includes('hangout')) return Users;
  if (lower.includes('cycl') || lower.includes('bike') || lower.includes('skate')) return Bike;
  if (lower.includes('av room') || lower.includes('theatre') || lower.includes('theater')) return Tv;
  if (lower.includes('library') || lower.includes('reading') || lower.includes('genius') || lower.includes('study')) return BookOpen;
  if (lower.includes('co-working') || lower.includes('coworking') || lower.includes('meeting')) return Laptop;
  if (lower.includes('dining') || lower.includes('barbeque') || lower.includes('bbq') || lower.includes('banquet')) return Utensils;
  if (lower.includes('atm') || lower.includes('bank')) return Landmark;
  if (lower.includes('shop') || lower.includes('supermarket') || lower.includes('store') || lower.includes('retail')) return ShoppingBag;
  if (lower.includes('yoga') || lower.includes('zen') || lower.includes('meditation')) return Flower2;
  if (lower.includes('seating') || lower.includes('bench') || lower.includes('lounge')) return Armchair;
  if (lower.includes('party') || lower.includes('amphitheater') || lower.includes('amphitheatre') || lower.includes('hall')) return PartyPopper;
  if (lower.includes('garden') || lower.includes('landscap') || lower.includes('lawn') || lower.includes('maze') || lower.includes('rooftop')) return Trees;
  if (lower.includes('park') && !lower.includes('car') && !lower.includes('reserve') && !lower.includes('visitor')) return Trees;
  if (lower.includes('parking') || lower.includes('car') || lower.includes('ev')) return Car;
  if (lower.includes('pool') || lower.includes('swim')) return Waves;
  if (lower.includes('power supply') || lower.includes('plug')) return Plug;
  if (lower.includes('power') || lower.includes('backup')) return Zap;
  if (lower.includes('lift') || lower.includes('elevator')) return ArrowUpDown;
  if (lower.includes('security') || lower.includes('guard')) return ShieldCheck;
  if (lower.includes('cctv')) return Video;
  if (lower.includes('gym') || lower.includes('fitness')) return Dumbbell;
  if (lower.includes('waste') || lower.includes('garbage')) return Trash2;
  if (lower.includes('sewage') || lower.includes('stp')) return Recycle;
  if (lower.includes('water') || lower.includes('rain') || lower.includes('drainage')) return Droplets;
  if (lower.includes('kid') || lower.includes('child') || lower.includes('play')) return Baby;
  if (lower.includes('maintenance') || lower.includes('staff')) return Wrench;
  if (lower.includes('street') || lower.includes('light')) return LampFloor;
  if (lower.includes('club')) return Building;
  if (lower.includes('jog') || lower.includes('track') || lower.includes('walk')) return Footprints;
  if (lower.includes('basketball') || lower.includes('court') || lower.includes('tennis') || lower.includes('badminton') || lower.includes('cricket') || lower.includes('soccer') || lower.includes('volleyball') || lower.includes('shuttle')) return Trophy;
  if (lower.includes('massage') || lower.includes('spa') || lower.includes('sauna')) return Sparkles;
  if (lower.includes('indoor game') || lower.includes('game') || lower.includes('snooker')) return Gamepad2;
  if (lower.includes('solar')) return Sun;
  return Check;
}

export default function AmenityIconGrid({ title, amenities = [] }) {
  if (!amenities || amenities.length === 0) return null;

  return (
    <section id="amenities" className="scroll-mt-24 bg-white p-6 sm:p-8 rounded-2xl border border-[#E6E1D6] shadow-subtle space-y-6">
      <div className="pb-3 border-b border-[#F0EBE1]">
        <h2 className="text-xl font-serif font-bold text-[#181B22] tracking-tight">
          {title} Amenities:
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {amenities.map((amenity, idx) => {
          const IconComponent = getAmenityIcon(amenity);
          return (
            <div
              key={idx}
              className="flex flex-col items-center text-center gap-2.5 p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E6E1D6]/80 hover:border-[#A88548]/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#A88548]/10 text-[#7D5D2A] flex items-center justify-center">
                <IconComponent className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-[#181B22] leading-snug">
                {amenity}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
