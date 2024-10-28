import { LabelText } from 'shared/ui/label';
import { Container } from './styles';
import { TagsOptions } from 'entities/tags';
import { Textarea } from 'shared/ui/Inputs/textarea';
import { MultiValue } from 'react-select';
import { Option } from 'shared/types';
import { useAppDispatch, useAppSelector } from 'shared/lib/store';
import {
	selectBookingApplicationMod,
	selectOrderForBooking,
	updateBookingNotes,
	updateBookingTags,
} from 'entities/orders';
import { Controller, ControllerRenderProps, useForm } from 'react-hook-form';
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { useClientForm } from 'features/booking/BookingClientForm';

type FormValues = {
	notes: string;
};

export const BookingForm = () => {
	const { control, setValue } = useForm<FormValues>({
		defaultValues: {
			notes: '',
		},
	});

	const [tagsOption, setTagsOption] = useState<string[] | []>([]);
	const { activeBookingBtn } = useClientForm();

	const order = useAppSelector(selectOrderForBooking);
	const dataIsLoaded = useRef(false);
	const dispatch = useAppDispatch();
	const applicationMod = useAppSelector(selectBookingApplicationMod);

	const selectTag = (values: MultiValue<Option>) => {
		const tags = values.map(val => val.label);
		dispatch(updateBookingTags({ tags }));
		activeBookingBtn();
	};

	const changeNotes = (
		event: ChangeEvent<HTMLTextAreaElement>,
		field: ControllerRenderProps<FormValues, 'notes'>,
	) => {
		const notes = event.target.value;
		field.onChange(event);
		dispatch(updateBookingNotes({ notes }));
		activeBookingBtn();
	};

	useEffect(() => {
		if (order && !dataIsLoaded.current) {
			const notes = order.notes;
			const tags = order.tags;

			if (notes) {
				setValue('notes', notes);
				dispatch(updateBookingNotes({ notes }));
			}

			if (tags.length) {
				setTagsOption(tags);
			}
		}
		dataIsLoaded.current = true;
	}, [order, setValue, dispatch]);

	const notesLabelText = useMemo(() => {
		if (applicationMod) {
			return 'заявке';
		} else {
			return 'бронированию';
		}
	}, [applicationMod]);

	return (
		<>
			<Container>
				<LabelText>Комментарий к {notesLabelText}</LabelText>
				<Controller
					name="notes"
					control={control}
					render={({ field }) => (
						<Textarea
							name={field.name}
							value={field.value}
							onChange={event => changeNotes(event, field)}
						/>
					)}
				/>
			</Container>

			<Container>
				<LabelText>Теги</LabelText>
				<TagsOptions
					isForOrder={true}
					onSelect={selectTag}
					tagsOptions={tagsOption}
				/>
			</Container>
		</>
	);
};
