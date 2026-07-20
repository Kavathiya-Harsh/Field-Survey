export const Typography = {
  styles: {
    display: {
      fontSize: 32,
      fontWeight: 'bold' as const,
      lineHeight: 40,
    },
    heading: {
      fontSize: 28,
      fontWeight: 'bold' as const,
      lineHeight: 36,
    },
    section: {
      fontSize: 22,
      fontWeight: '600' as const,
      lineHeight: 28,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: '600' as const,
      lineHeight: 24,
    },
    body: {
      fontSize: 16,
      fontWeight: 'normal' as const,
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      fontWeight: 'normal' as const,
      lineHeight: 20,
    },
    small: {
      fontSize: 12,
      fontWeight: '500' as const,
      lineHeight: 16,
    },
    button: {
      fontSize: 16,
      fontWeight: '600' as const,
      lineHeight: 24,
    },
    // Legacy support to prevent immediate breakage
    h1: { fontSize: 32, fontWeight: 'bold' as const, lineHeight: 40 },
    h2: { fontSize: 28, fontWeight: 'bold' as const, lineHeight: 36 },
    h3: { fontSize: 22, fontWeight: '600' as const, lineHeight: 28 },
    label: { fontSize: 14, fontWeight: '600' as const, lineHeight: 20 },
  }
};
