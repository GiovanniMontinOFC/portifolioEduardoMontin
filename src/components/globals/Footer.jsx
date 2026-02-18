import { Scissors, Heart } from "lucide-react";
import { SubTitle, Description, QuickList, QuickLinkButton } from "../styles/globals/global-styles";
import { 
  FooterContainer, 
  FooterContent, 
  FooterGrid, 
  BottomBar 
} from "../styles/components/footer-styles";
import { EmptyBox } from "../styles/globals/pages-styles";
import { Link } from "react-scroll";




function Footer() {
  const currentYear = new Date().getFullYear();

  // Constantes para props repetidas
  const boxProps = { $flexDirection: "column", $alignItems: "flex-start", $justifyContent: "flex-start"};
  const subTitleProps = { $typeStyle: "primary", $fontWeight: "600", $marginValue: "0 0 1rem 0", $fontSize: "1rem" };
  const textProps = { $marginValue: "0", $textAlignValue: "start", $fontSize: ".8rem"};

  return (
    <FooterContainer>
      <FooterContent>
        <FooterGrid>
          {/* Brand */}
          <EmptyBox {...boxProps}>
            <EmptyBox $justifyContent="flex-start" $alignItems="center" $flexDirection="row">
              <Scissors className="w-6 h-6" color="#fe9a00" style={{ margin: "0 0.75rem 0 0", flexShrink: 0 }}/>
              <SubTitle {...subTitleProps}><strong>Eduardo Montin Barbosa</strong></SubTitle>
            </EmptyBox>
            <Description {...textProps}>
              Barbeiro profissional dedicado a transformar estilos e construir confiança
              através de cortes impecáveis e atendimento personalizado.
            </Description>
          </EmptyBox>

          {/* Quick Links */}
          <EmptyBox {...boxProps}>
            <SubTitle {...subTitleProps}>Links Rápidos</SubTitle>
            <QuickList>
              <li>
                <QuickLinkButton>
                  <Link to="sobre" smooth={true} duration={500}>Sobre Mim</Link>
                </QuickLinkButton>
              </li>
              <li>
                <QuickLinkButton>
                  <Link to="portifolio" smooth={true} duration={500}>Portfólio</Link>
                </QuickLinkButton>
              </li>
              <li>
                <QuickLinkButton>
                  <Link to="servicos" smooth={true} duration={500}>Serviços</Link>
                </QuickLinkButton>
              </li>
              <li>
                <QuickLinkButton>
                  <Link to="contato" smooth={true} duration={500}>Contato</Link>
                </QuickLinkButton>
              </li>
            </QuickList>
          </EmptyBox>


          {/* Contact Info */}
          <EmptyBox {...boxProps}>
            <SubTitle {...subTitleProps}>Contato</SubTitle>
            <QuickList>
              <li>📞 (11) 91826-8898</li>
              <li>✉️ edubarber333@gmail.com</li>
              <li>📍 São Paulo, SP</li>
              <li style={{ paddingTop: "0.5rem", color: "#c17400" }}>Disponível para freelancer e entrevistas de emprego</li>
            </QuickList>
          </EmptyBox>
        </FooterGrid>

        {/* Bottom */}
        <BottomBar>
          <Description {...textProps}>
            © {currentYear} Eduardo Montin Barbosa LTDA. Todos os direitos reservados.
          </Description>
          <Description {...textProps}>
            Feito com <Heart className="w-4 h-4" size={12} color="#fe9a00" fill="#fe9a00" /> e dedicação
          </Description>
        </BottomBar>
      </FooterContent>
    </FooterContainer>
  );
}

export default Footer;