import { SkinCard } from 'threditor-app'

const thumb = (label: string, bg: string, fg: string) =>
  `https://placehold.co/128x128/${bg}/${fg}.png?text=${encodeURIComponent(label)}`

export const Default = () => (
  <div style={{ background: '#0A0A0A', padding: 24, maxWidth: 240 }}>
    <SkinCard
      skin={{
        id: 'sk1',
        name: 'Forest Knight',
        ownerUsername: 'pixelsmith',
        thumbnailUrl: thumb('FK', '14532d', '4ade80'),
        tags: ['knight', 'green', 'armor', 'fantasy'],
        likeCount: 128,
      }}
    />
  </div>
)

export const Liked = () => (
  <div style={{ background: '#0A0A0A', padding: 24, maxWidth: 240 }}>
    <SkinCard
      initialLiked
      skin={{
        id: 'sk2',
        name: 'Redstone Wizard',
        ownerUsername: 'glowstone',
        thumbnailUrl: thumb('RW', '3b0764', '00E5FF'),
        tags: ['wizard', 'redstone', 'robe'],
        likeCount: 342,
      }}
    />
  </div>
)

export const Grid = () => (
  <div
    style={{
      background: '#0A0A0A',
      padding: 24,
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 16,
      maxWidth: 480,
    }}
  >
    <SkinCard
      skin={{
        id: 'g1',
        name: 'Lava Golem',
        ownerUsername: 'obsidian',
        thumbnailUrl: thumb('LG', '1a1a1a', 'f97316'),
        tags: ['golem', 'lava', 'obsidian'],
        likeCount: 57,
      }}
    />
    <SkinCard
      initialLiked
      skin={{
        id: 'g2',
        name: 'Cyber Shogun',
        ownerUsername: 'neon_edo',
        thumbnailUrl: thumb('CS', '0f172a', '00E5FF'),
        tags: ['cyber', 'neon', 'kimono'],
        likeCount: 891,
      }}
    />
  </div>
)
