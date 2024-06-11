import { Link } from "react-router-dom";
import { LogoText } from "./style";

export const Logo = () => {
    return (
        <Link to='/'><LogoText>Matreshka</LogoText></Link>
    );
}