import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleButtonProps {
  variant?: 'compact' | 'inline' | 'drawer';
  className?: string;
}

export function ThemeToggleButton({ variant = 'inline', className = '' }: ThemeToggleButtonProps) {
  const { isDark, toggleTheme } = useTheme();
  const nextLabel = isDark ? 'Light' : 'Dark';
  const ariaLabel = isDark ? 'Switch to Light theme' : 'Switch to Dark theme';

  if (variant === 'drawer') {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={ariaLabel}
        aria-pressed={isDark}
        className={`w-full min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#0f172a] dark:text-[#f8fafc] hover:bg-white dark:hover:bg-[#1e293b] flex items-center justify-between transition-colors ${className}`}
      >
        <span className="flex items-center gap-2.5">
          {isDark ? (
            <Sun className="w-4 h-4 text-[#e2c06d]" />
          ) : (
            <Moon className="w-4 h-4 text-[#8c6d1f]" />
          )}
          <span>{isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}</span>
        </span>
        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] text-[#475569] dark:text-[#cbd5e1]">
          {isDark ? 'Dark' : 'Light'}
        </span>
      </button>
    );
  }

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={ariaLabel}
        aria-pressed={isDark}
        title={ariaLabel}
        className={`min-w-[40px] min-h-[40px] px-2.5 py-2 rounded-lg flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] bg-white dark:bg-[#0f172a] hover:bg-[#f8fafc] dark:hover:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] hover:border-[#94a3b8] dark:hover:border-[#e2c06d] transition-colors whitespace-nowrap shrink-0 ${className}`}
      >
        {isDark ? (
          <Sun className="w-4 h-4 text-[#e2c06d]" />
        ) : (
          <Moon className="w-4 h-4 text-[#8c6d1f]" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={ariaLabel}
      aria-pressed={isDark}
      title={ariaLabel}
      className={`px-3 py-2 rounded-lg text-xs font-semibold text-[#475569] dark:text-[#e2e8f0] hover:text-[#0f172a] dark:hover:text-white bg-white dark:bg-[#0f172a] hover:bg-[#f8fafc] dark:hover:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] hover:border-[#94a3b8] dark:hover:border-[#e2c06d] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${className}`}
    >
      {isDark ? (
        <Sun className="w-3.5 h-3.5 text-[#e2c06d]" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-[#8c6d1f]" />
      )}
      <span>{nextLabel}</span>
    </button>
  );
}
