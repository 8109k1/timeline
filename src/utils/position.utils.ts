/**
 * Calculate pixel position from date
 */
export const calculatePosition = (
  date: Date,
  startDate: Date,
  pixelsPerDay: number
): number => {
  const msPerDay = 1000 * 60 * 60 * 24;
  const daysSinceStart = (date.getTime() - startDate.getTime()) / msPerDay;
  return Math.round(daysSinceStart * pixelsPerDay);
};

/**
 * Calculate duration in pixels
 */
export const calculateDuration = (
  startDate: Date,
  endDate: Date,
  pixelsPerDay: number
): number => {
  const msPerDay = 1000 * 60 * 60 * 24;
  const durationDays = (endDate.getTime() - startDate.getTime()) / msPerDay;
  return Math.max(20, Math.round(durationDays * pixelsPerDay));
};

/**
 * Calculate date from pixel position
 */
export const calculateDateFromPosition = (
  position: number,
  startDate: Date,
  pixelsPerDay: number
): Date => {
  const days = Math.round(position / pixelsPerDay);
  const result = new Date(startDate);
  result.setDate(result.getDate() + days);
  return result;
};

/**
 * Get column width based on view mode
 */
export const getColumnWidth = (viewMode: 'day' | 'week' | 'month'): number => {
  switch (viewMode) {
    case 'day': return 40;
    case 'week': return 120;
    case 'month': return 160;
    default: return 120;
  }
};

/**
 * Get pixels per day based on view mode
 */
export const getPixelsPerDay = (viewMode: 'day' | 'week' | 'month'): number => {
  switch (viewMode) {
    case 'day': return 40;
    case 'week': return 17; // 120px / 7 days
    case 'month': return 5; // 160px / 30 days approx
    default: return 17;
  }
};
