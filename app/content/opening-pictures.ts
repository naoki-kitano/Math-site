// Filled by the RSC build from the actual first frame of each lesson.
// If the project is rendered outside Vite, use the normal loading state.
export type OpeningPicture = Readonly<{start:string;still?:string}>;
export const openingPictures: Readonly<Record<string,OpeningPicture|undefined>> = {};
