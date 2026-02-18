// ServicesPage.tsx
import { Scissors, Sparkles, Wind, Crown, Brush } from "lucide-react";
import { PageContainer, EmptyBox } from "../styles/globals/pages-styles";
import { SubTitle, Button, Description } from "../styles/globals/global-styles";
import {
  ServiceCard,
  ServiceIconWrapper,
  ServiceDescription,
  AdditionalInfoBox
} from "../styles/components/services-styles";
import { CarouselContainer, CarouselTrack } from "../styles/globals/carousel-styles";



function ServicesPage() {
  const services = [
    {
      icon: Scissors,
      title: "Corte Personalizado",
      description:
        "Cortes modernos e clássicos adaptados ao seu estilo e formato de rosto.",
      price: "A partir de R$ 40",
    },
    {
      icon: Sparkles,
      title: "Barba",
      description:
        "Aparação, modelagem e design de barba com técnicas profissionais.",
      price: "A partir de R$ 40",
    },
    {
      icon: Wind,
      title: "Degradê & Fade",
      description: "Degradês impecáveis com transições suaves e precisas.",
      price: "A partir de R$ 30",
    },
    {
      icon: Brush,
      title: "Quimícas & Coloração",
      description:
        "Técnicas avançadas e seguras para realçar seu estilo com o famoso nevou, o cabelo de cria ou cores diversas.",
      price: "A partir de R$ 80",
    },
    {
      icon: Crown,
      title: "Tranças",
      description:
        "Tranças elaboradas com técnicas profissionais e belos acabamentos.",
      price: "A partir de R$ 80",
    },
  ];

  const oficialInstagram = import.meta.env.VITE_OFICIAL_INSTAGRAM;

  return (
    <PageContainer $paddingValue="65px" $height="auto">
      <EmptyBox
        $flexDirection="column"
        $alignItems="center"
        $marginValue="0 0 2rem 0"
      >
        <SubTitle $typeStyle="secondary">SERVIÇOS</SubTitle>
        <SubTitle $typeStyle="primary">Especialidades & Serviços</SubTitle>
        <Description>
          Ofereço uma gama completa de serviços de barbearia com foco em
          qualidade, precisão e atendimento personalizado.
        </Description>
      </EmptyBox>

      {/* Carrossel */}
      <CarouselContainer>
        <CarouselTrack>
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ServiceCard key={index}>
                <ServiceIconWrapper>
                  <Icon size={32} color="#fe9a00" />
                </ServiceIconWrapper>
                <SubTitle $fontWeight="700" $typeStyle="primary">{service.title}</SubTitle>
                <ServiceDescription>{service.description}</ServiceDescription>
                {/* <SubTitle $fontWeight="500" $typeStyle="secondary">{service.price}</SubTitle> */}
              </ServiceCard>
            );
          })}
        </CarouselTrack>
        </CarouselContainer>

      <AdditionalInfoBox>
        <SubTitle $typeStyle="primary">Disponível para Barbearias</SubTitle>
        <ServiceDescription style={{ maxWidth: "65%" }}>
          Procurando um barbeiro experiente para sua equipe? Estou disponível
          para trabalhos freelance, substituições ou contrato fixo. Entre em
          contato para discutir oportunidades de colaboração.
        </ServiceDescription>
        <Button $typeStyle="primary" $marginValue="1rem" $heightValue="3rem"
          onClick={() =>
            window.open(oficialInstagram, "_blank")
          }
        >
          Fale Comigo
        </Button>
      </AdditionalInfoBox>
    </PageContainer>
  );
}

export default ServicesPage;