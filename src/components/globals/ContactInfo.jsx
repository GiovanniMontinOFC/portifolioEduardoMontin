import { Phone, Mail, MapPin } from "lucide-react";
import { SiInstagram, SiTiktok , SiLinkedin } from "react-icons/si";
import { SubTitle} from "../styles/globals/global-styles";
import { 
  ContactWrapper, 
  InfoCard, 
  IconWrapper, 
  InfoText, 
  SocialLink, 
  InfoBox 
} from "../styles/components/contact-styles";
import { EmptyBox } from "../styles/globals/pages-styles";




export default function ContactInfo() {

  const oficialEmail = import.meta.env.VITE_OFICIAL_EMAIL;
  const oficialPhone = import.meta.env.VITE_OFICIAL_PHONE;
  const oficialInstagram = import.meta.env.VITE_OFICIAL_INSTAGRAM;
  const oficialLinkedin = import.meta.env.VITE_OFICIAL_LINKEDIN;

  const contactInfo = [
    { icon: Phone, label: "Telefone", value: oficialPhone, link: `tel:+55${oficialPhone.replace(/\D/g, '')}` },
    { icon: Mail, label: "Email", value: oficialEmail, link: `mailto:${oficialEmail}` },
    { icon: MapPin, label: "Localização", value: "São Paulo, SP", link: "https://www.google.com/maps/place/S%C3%A3o+Paulo,+SP" },
  ];

  const socialLinks = [
    { icon: SiInstagram, link: oficialInstagram, label: "Instagram" },
    { icon: SiTiktok , link: "#", label: "TikTok" },
    { icon: SiLinkedin, link: oficialLinkedin, label: "LinkedIn" },
  ];


  return (
      <ContactWrapper>
        {/* Informações de contato */}
 
        <EmptyBox $flexDirection="column"  $alignItems="flex-start" style={{ width: "100%", boxSizing: "border-box", padding: "0 1rem" }}>
          <SubTitle $typeStyle="primary" $marginValue="0 0 1.5rem 0">
            Informações de Contato
          </SubTitle>
          <div style={{ display: "grid", gap: "1rem", width: "100%" }}>
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <InfoCard key={index} href={info.link} target="_blank">
                  <IconWrapper>
                    <Icon />
                  </IconWrapper>
                  <InfoText>
                    <span>{info.label}</span>
                    <strong>{info.value}</strong>
                  </InfoText>
                </InfoCard>
              );
            })}
          </div>
        </EmptyBox>


        <EmptyBox $flexDirection="column" $alignItems="flex-start" $justifyContent="flex-start" $paddingValue="2rem 1rem 0 1rem" style={{ width: "100%", boxSizing: "border-box", height: "auto" }}>
            {/* Atendimento */}
            <InfoBox>
            <SubTitle $typeStyle="primary" $marginValue="0 0 1rem 0">
                Atendimento
            </SubTitle>
            <p>📍 Barbearia Vikins - Moema</p>
            <p>⏰ Segunda a Sábado</p>
            <p>🕐 Das 9h às 20h</p>
            <small>*Atendimento em domicílio: sob agendamento</small>
            </InfoBox>
            {/* Redes sociais */}

            <SubTitle $typeStyle="primary" $marginValue="0 0 1rem 0">
                Redes Sociais
            </SubTitle>
           <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "flex-start" }}>
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <SocialLink target="_blank" key={index} href={social.link} aria-label={social.label}>
                  <Icon size={24} />
                </SocialLink>
              );
            })}
           </div>
        </EmptyBox>
      </ContactWrapper>
  );
}