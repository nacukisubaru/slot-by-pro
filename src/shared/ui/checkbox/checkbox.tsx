import { FC, ReactNode } from 'react';
import { CheckboxInput, Label, Wrapper } from './styles';
interface CheckboxProps {
    children: ReactNode
}

export const Checkbox: FC<CheckboxProps> = ({children}) => (
  <Wrapper>
    <CheckboxInput type="checkbox" id="checkbox" />
    <Label htmlFor="checkbox">{children}</Label>
  </Wrapper>
);