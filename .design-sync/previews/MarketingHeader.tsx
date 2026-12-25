import { MarketingHeader } from 'threditor-app'

export const Default = () => (
  <div style={{ background: '#0A0A0A', minHeight: 120 }}>
    <MarketingHeader />
  </div>
)

export const FeaturesActive = () => (
  <div style={{ background: '#0A0A0A', minHeight: 120 }}>
    <MarketingHeader activePath="/features" />
  </div>
)
