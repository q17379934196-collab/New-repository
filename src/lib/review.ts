const REVIEW_INTERVAL_DAYS = [1, 3, 7, 14, 30, 60];

export function getNextLevel(currentLevel: number, rating: 'again' | 'good'): number {
  if (rating === 'again') {
    return 0;
  }

  return Math.min(currentLevel + 1, REVIEW_INTERVAL_DAYS.length - 1);
}

export function calculateNextReviewDate(baseDate: Date, level: number): string {
  const days = REVIEW_INTERVAL_DAYS[level] ?? REVIEW_INTERVAL_DAYS[0];
  const next = new Date(baseDate);
  next.setDate(next.getDate() + days);
  return next.toISOString().slice(0, 10);
}
