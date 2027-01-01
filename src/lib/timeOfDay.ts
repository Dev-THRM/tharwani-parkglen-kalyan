export type TimeOfDay = 'morning' | 'day' | 'evening' | 'night';
export type TimeThemePref = 'auto' | TimeOfDay;

const STORAGE_KEY = 'parkglen-time-theme';

export function detectTimeOfDay(date = new Date()): TimeOfDay {
  const hour = date.getHours();
  if (hour >= 5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'evening';
  return 'night';
}

export function loadTimeThemePref(): TimeThemePref {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'auto' || saved === 'morning' || saved === 'day' || saved === 'evening' || saved === 'night') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'auto';
}

export function saveTimeThemePref(pref: TimeThemePref): void {
  try {
    localStorage.setItem(STORAGE_KEY, pref);
  } catch {
    // ignore storage errors
  }
}

export const TIME_THEME_META: Record<
  TimeOfDay,
  {
    label: string;
    shortLabel: string;
    isDark: boolean;
    greeting: string;
  }
> = {
  morning: {
    label: 'Morning',
    shortLabel: 'Morning',
    isDark: false,
    greeting: 'Good Morning',
  },
  day: {
    label: 'Afternoon',
    shortLabel: 'Afternoon',
    isDark: false,
    greeting: 'Good Afternoon',
  },
  evening: {
    label: 'Evening',
    shortLabel: 'Evening',
    isDark: false,
    greeting: 'Good Evening',
  },
  night: {
    label: 'Night',
    shortLabel: 'Night',
    isDark: true,
    greeting: 'Good Evening',
  },
};
