//selectors
export {
	selectPersons,
	selectPersonId,
	selectPerson,
	selectPersonsError,
	selectPersonError,
	selectPersonBookList,
	selectPersonListLoader,
	selectPersonLoader,
	selectDefaultPerson,
} from './model/selector';

//thunks
export {
	getPersons,
	updatePerson,
	getPerson,
	getPersonsBookList,
} from './model/personThunk';

//types
export type { Person, PersonData, PersonFields } from './model/types';

//ui
export { PersonBookProvider } from './ui/personBook/personBookProvider';
export { PersonLastVisit } from './ui/personFilters/personLastVisit';
export { PersonNotesMarker } from './ui/personFilters/PersonNotesMarker';
export { PersonFieldsRowInfo } from './ui/personInfo/personFieldsRowInfo';
export { resetPersonDetail, setSelectedPerson } from './model/personSlice';
export { PersonForm } from './ui/personForm/personForm';
export { PersonBook } from './ui/personBook/personBook';

//lib
export { personReducer, resetError } from './model/personSlice';
export { usePerson } from './lib/hooks/usePerson';

export { updatePersonBookItem } from './model/personSlice';

export type { TUpdateOrderType } from './lib/types';
