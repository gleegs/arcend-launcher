import type { CSSProperties } from 'react'

// Couleurs propres à chaque arc (dégradés du site), partagées par la pastille
// « Nouveau » des vidéos et le titre « Arc 0X » de la sidebar.
// --pulse-color = couleur de l'onde du pulse (cf. .new-badge-pulse dans index.css).
export type ArcBadgeStyle = CSSProperties & { '--pulse-color': string }

export const ARC_BADGE_STYLES: Record<string, ArcBadgeStyle> = {
  'arcend-horror': {
    background: 'linear-gradient(90deg, #990003 0%, #B20003 49%, #2E0001 94%)',
    color: '#FFF0E6',
    '--pulse-color': 'rgba(229, 20, 28, 0.6)',
  },
  'arcend-prologue': {
    background:
      'linear-gradient(90deg, #E6852C 0%, #E76314 15%, #EB4609 46%, #F2033E 56%, #E70194 68%, #BA2DFF 82%, #3661FF 100%)',
    color: '#FFF0E6',
    '--pulse-color': 'rgba(186, 45, 255, 0.6)',
  },
}
