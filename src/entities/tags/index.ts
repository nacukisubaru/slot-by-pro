export {
	selectTagsForPerson,
	selectTagsForOrder,
	selectTagsForPersonMap,
	selectTagsForOrderMap,
} from './model/selector';
export { tagsReducer } from './model/tagsSlice';
export { getTagsForPerson, getTagsForOrder } from './model/tagsThunk';
export type { Tag, TagParams } from './model/types';
export { TagsOptions } from './ui/TagsOptions';
