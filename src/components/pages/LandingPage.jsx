import {Button, Title} from "../styles/globals/global-styles";
import {PageContainer, EmptyBox} from "../styles/globals/pages-styles";
import background from "../../assets/images/landing-backgroundblur.png";
import { ArrowDown } from 'lucide-react';
import { Link } from "react-scroll";

function LandingPage() {
    return (
        <PageContainer $backgroundUrl={background}>
            <Button $marginValue="0.5rem" $heightValue="2rem">Disponível para Freelance</Button>

            <Title $typeStyle="primary">Eduardo Montin Barbosa</Title> 
            <Title $typeStyle="secondary">Barbeiro Profissional</Title>


            <p>Especializado em cortes modernos, degradês impecáveis e barbas esculpidas.</p> 
            <p> +2 anos de experiência transformando visuais e autoestima.</p>

            <EmptyBox $marginValue="1rem" $justifyContent="center" $width="30vw">
                <Link to="contato" smooth={true} duration={500}> 
                    <Button $typeStyle="primary" $marginValue="0.5rem" $heightValue="3rem"> 
                        Agendar Horário               
                    </Button>
                </Link> 
                <Link to="portifolio" smooth={true} duration={500}>
                    <Button $typeStyle="secondary" $marginValue="0.5rem" $heightValue="3rem">
                        Ver Portifólio
                    </Button>            
                </Link>
            </EmptyBox>
            <EmptyBox $justifyContent="center" >
                <ArrowDown size={28} color="rgb(251, 128, 28)" style={{ marginTop: '2rem' }} />
            </EmptyBox>
        </PageContainer>
    );
}

export default LandingPage;