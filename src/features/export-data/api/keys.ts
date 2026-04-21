export const exportKeys = {
  all: ['exports'] as const,
  history: (days: number) => [...exportKeys.all, 'history', days] as const,
}
