/** Narrowed presentational subset of the app's TemplateMeta. */
export type TemplateMeta = {
    id: string;
    label: string;
    variant: 'classic' | 'slim';
    /** Absolute URL to a square thumbnail. */
    thumbnail: string;
};
type Props = {
    template: TemplateMeta;
    onClick?: () => void;
};
export declare function TemplateCard({ template, onClick }: Props): import("react/jsx-runtime").JSX.Element;
export {};
