const { screen, render } = require("@testing-library/react")
import {ButtonContained} from './buttonContained';

describe('test buttonContained')

test('test button', () => {
render(<ButtonContained />)
    const btn = screen.getByRole('button');
    
})