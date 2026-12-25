import * as React from 'react';

/**
 * SkinCard — from threditor-app@0.1.0.
 */
export interface SkinCardProps {
  skin: GallerySkin;
  /** Initial liked state for the viewer. */
  initialLiked?: boolean;
  /** Optional callback fired with the next liked state on toggle. */
  onToggleLike?: (liked: boolean) => void;
}

export declare const SkinCard: React.ComponentType<SkinCardProps>;
