export {
	selectTagsForPerson,
	selectTagsForOrder,
	selectTagsForPersonMap,
	selectTagsForOrderMap,
	selectOrderTagsOptions,
	selectOrderTagsNames,
	selectOrderTagsSlugNamesMap,
	selectOrderSlugTagsMap,
	selectPersonTagsOptions,
	selectPersonSlugTagsMap,
	selectPersonTagsSlugNamesMap,
	selectPersonTagsNames,
} from './model/selector';
export { tagsReducer } from './model/tagsSlice';
export { getTagsForPerson, getTagsForOrder } from './model/tagsThunk';
export type { Tag, TagParams } from './model/types';
export { TagsOptions } from './ui/TagsOptions';
export { Tags } from './ui/Tags';
