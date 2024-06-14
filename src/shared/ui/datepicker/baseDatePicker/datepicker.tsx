import { useEffect, useState } from 'react';
import { format } from 'date-fns';

import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';

export const DatePicker = () => {
  const [selected, setSelected] = useState<Date>();

  let footer = <p>Please pick a day.</p>;
  if (selected) {
    footer = <p>You picked {format(selected, 'PP')}.</p>;
  }

  const addDay = () => {
    var date = new Date();
    date.setDate(date.getDate() + 1);
    setSelected(date);
    console.log(date);
  }

  // useEffect(() => {
    
  // }, [selected])
  
  return (
      <DayPicker
        mode="single"
        selected={selected}
        onSelect={setSelected}
        footer={footer}
      />
  );
}