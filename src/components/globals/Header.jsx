import { HeaderContainer, Logo } from "../styles/components/header-styles.tsx";
import Navigation from "./Navigation";
import {Scissors} from 'lucide-react';
import { EmptyBox } from "../styles/globals/pages-styles.tsx";



function Header() {
    return (
        <HeaderContainer>
            <EmptyBox $width="250px" $justifyContent="space-evenly">
                <Scissors size={28} color="rgb(251, 128, 28)" />
                <Logo>Eduardo Montin</Logo>
            </EmptyBox>
            <Navigation />
        </HeaderContainer>
    );
}

export default Header;