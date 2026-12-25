/** Narrowed presentational subset of the app's GallerySkin. */
export type GallerySkin = {
    id: string;
    name: string;
    ownerUsername: string;
    thumbnailUrl: string;
    tags: string[];
    likeCount: number;
};
type Props = {
    skin: GallerySkin;
    /** Initial liked state for the viewer. */
    initialLiked?: boolean;
    /** Optional callback fired with the next liked state on toggle. */
    onToggleLike?: (liked: boolean) => void;
};
export declare function SkinCard({ skin, initialLiked, onToggleLike }: Props): import("react/jsx-runtime").JSX.Element;
export {};
