import { useRef } from 'react';
import {
  CookingPot,
  UtensilsCrossed,
  Utensils,
  ChefHat,
  Coffee,
  Package,
  Gift,
  Flame,
} from 'lucide-react';
import { STORIES, type StoryIconKey } from '../data/stories';
import { useStore } from '../context/StoreContext';

const STORY_ICON_MAP: Record<StoryIconKey, typeof CookingPot> = {
  cookware: CookingPot,
  utensils: ChefHat,
  tableware: Utensils,
  kettle: UtensilsCrossed,
  coffee: Coffee,
  storage: Package,
  dowry: Gift,
  grill: Flame,
};

export function StoryBar() {
  const { setActiveStoryId } = useStore();
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleOpenStory = (storyId: string) => {
    setActiveStoryId(storyId);
  };

  return (
    <section aria-label="استوری‌های منتخب فروشگاه لوازم آشپزخانه امیر" className="py-4 sm:py-5">
      <div className="max-w-[1380px] mx-auto">
        <div className="overflow-x-auto no-scrollbar">
          {/* w-max + mx-auto centers the group when it fits, while keeping start/end 100% reachable when scrolling */}
          <div className="flex items-start gap-4 sm:gap-6 w-max mx-auto px-4 sm:px-6 pt-1 pb-2">
            {STORIES.map((story, idx) => {
              const IconComponent = STORY_ICON_MAP[story.icon];
              const ringClasses = [
                'ring-[#f6504c] shadow-[0_6px_18px_rgba(246,80,76,0.2)]',
                'ring-[#feb814] shadow-[0_6px_18px_rgba(254,184,20,0.2)]',
                'ring-[#90cc36] shadow-[0_6px_18px_rgba(144,204,54,0.2)]',
              ][idx % 3];
              return (
                <button
                  key={story.id}
                  ref={(el) => {
                    triggerRefs.current[story.id] = el;
                  }}
                  type="button"
                  data-story-trigger={story.id}
                  onClick={() => handleOpenStory(story.id)}
                  className="group flex flex-col items-center w-[76px] sm:w-[86px] shrink-0 focus:outline-none cursor-pointer"
                >
                  {/* Circular Story Frame */}
                  <div
                    dir="ltr"
                    className={`relative flex items-center justify-center w-[72px] h-[72px] sm:w-[82px] sm:h-[82px] rounded-full p-[3px] ring-2 ring-offset-2 ring-offset-[var(--brand-background)] bg-[var(--brand-surface)] transition-transform duration-200 group-hover:scale-[1.03] group-focus-visible:ring-offset-4 ${ringClasses}`}
                  >
                    <div className="w-full h-full rounded-full bg-[var(--brand-dark)] text-white flex items-center justify-center">
                      <IconComponent
                        className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    {story.badge && (
                      <span
                        dir="rtl"
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-[var(--brand-primary)] text-white text-[10px] font-bold leading-none shadow-sm whitespace-nowrap"
                      >
                        {story.badge}
                      </span>
                    )}
                  </div>

                  <span className="mt-3 text-[11px] sm:text-xs font-medium text-[var(--brand-text)] text-center leading-tight line-clamp-1 w-full">
                    {story.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
