import { TemplateCard } from 'threditor-app'

const thumb = (label: string, bg: string, fg: string) =>
  `https://placehold.co/120x120/${bg}/${fg}.png?text=${encodeURIComponent(label)}`

export const Default = () => (
  <div style={{ background: '#0A0A0A', padding: 24, maxWidth: 160 }}>
    <TemplateCard
      template={{
        id: 'classic-hoodie',
        label: 'Hoodie',
        variant: 'classic',
        thumbnail: thumb('Hood', '171717', '00E5FF'),
      }}
    />
  </div>
)

export const Slim = () => (
  <div style={{ background: '#0A0A0A', padding: 24, maxWidth: 160 }}>
    <TemplateCard
      template={{
        id: 'slim-explorer',
        label: 'Explorer',
        variant: 'slim',
        thumbnail: thumb('Expl', '14532d', '4ade80'),
      }}
    />
  </div>
)

export const Unavailable = () => (
  <div style={{ background: '#0A0A0A', padding: 24, maxWidth: 160 }}>
    <TemplateCard
      template={{
        id: 'broken-thumb',
        label: 'Missing Thumb',
        variant: 'classic',
        thumbnail: 'https://example.invalid/does-not-exist.png',
      }}
    />
  </div>
)

export const Row = () => (
  <div style={{ background: '#0A0A0A', padding: 24, display: 'flex', gap: 12 }}>
    <TemplateCard
      template={{ id: 't1', label: 'Knight', variant: 'classic', thumbnail: thumb('Kn', '1a1a1a', 'f97316') }}
    />
    <TemplateCard
      template={{ id: 't2', label: 'Astronaut', variant: 'slim', thumbnail: thumb('Astro', '0f172a', '00E5FF') }}
    />
    <TemplateCard
      template={{ id: 't3', label: 'Pirate', variant: 'classic', thumbnail: thumb('Pir', '3b0764', 'EDEDED') }}
    />
  </div>
)
