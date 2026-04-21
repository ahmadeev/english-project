export const viewerKeys = {
  all: ['viewer'] as const,
  context: () => [...viewerKeys.all, 'context'] as const,
}
