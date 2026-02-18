import { 
  Title, 
  SubTitle, 
  Description, 
} from "../styles/globals/global-styles"; 
import { PageContainer, EmptyBox } from "../styles/globals/pages-styles";
import ContactForms from "../globals/ContactForms";
import ContactInfo from "../globals/ContactInfo";



function ContactPage() {
 

  return (
    <PageContainer  $paddingValue="4rem 1rem" $height="auto" $flexDirection="row" $alignItems="center">
      
      <EmptyBox $flexDirection="column" $alignItems="center" $width="100%">
          <SubTitle $typeStyle="secondary" $marginValue="0 0 1rem 0">
            CONTATO
          </SubTitle>
          <Title $typeStyle="primary">Vamos Conversar?</Title>
          <Description $marginValue="1rem 0 3rem 0">
            Seja para agendar um horário ou discutir oportunidades de trabalho em barbearias,
            estou aqui para atendê-lo. Preencha o formulário ou entre em contato direto.
          </Description>
        </EmptyBox>

      <ContactForms />
      <ContactInfo />
    </PageContainer>
  );
}

export default ContactPage;