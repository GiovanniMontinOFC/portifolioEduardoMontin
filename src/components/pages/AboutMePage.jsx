// AboutMePage.tsx
import { SubTitle } from "../styles/globals/global-styles";
import { PageContainer, EmptyBox, ImageWrapper, Image} from "../styles/globals/pages-styles";
import aboutMeImage from "../../assets/images/aboutme-image.jpg";
import { Award, Users, Clock, TrendingUp } from "lucide-react";
import {
  ExpertiseBadge,
  ExpertiseValue,
  ExpertiseLabel,
  StatsGrid,
  StatItem,
  StatIconWrapper,
  StatValue,
  StatLabel,
} from "../styles/components/aboutme-styles";



function AboutMePage() {
  const stats = [
    { icon: Clock, label: "Anos em barbearias", value: "2+" },
    { icon: Users, label: "Clientes Atendidos", value: "2000+" },
    { icon: Award, label: "Cursos/Certificações", value: "2" },
    { icon: TrendingUp, label: "Taxa de Satisfação", value: "99.9%" },
  ];

  return (
    <PageContainer 
       $flexDirection="row" 
       $height="80vh" 
       $paddingValue="65px 0 65px 0" 
       $marginValue="55px 100px" 
       style={{ flexWrap: 'nowrap' }}
    >
      {/* Imagem com badge */}
      <ImageWrapper>
        <Image src={aboutMeImage} alt="Imagem de Eduardo Montin" />
        <ExpertiseBadge>
          <ExpertiseValue>+6 anos</ExpertiseValue>
          <ExpertiseLabel>Cortando cabelos</ExpertiseLabel>
        </ExpertiseBadge>
      </ImageWrapper>

      {/* Texto e estatísticas */}
      <EmptyBox
        $marginValue="0 4%"
        $width="auto"
        $alignItems="flex-start"
        $flexDirection="column"
        $height="auto"
      >
        <SubTitle $typeStyle="secondary" >SOBRE MIM</SubTitle>
        <SubTitle $typeStyle="primary">
          Transformando Estilos, Construindo Confiança
        </SubTitle>

        <p>
          Sou um barbeiro apaixonado por meu ofício, dedicado a proporcionar não
          apenas um corte de cabelo, mas uma experiência completa de cuidado
          pessoal. Possuo <strong>2 anos de experiência</strong>, nos quais me especializei em
          técnicas modernas e clássicas de barbearia.
        </p>

        <p>
          Meu objetivo é entender a personalidade de cada cliente e criar um
          visual que reflita sua individualidade. Seja você um cliente particular
          buscando um estilo único ou uma barbearia procurando um profissional
          experiente, estou pronto para superar expectativas.
        </p>

        {/* Estatísticas */}
        <StatsGrid>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <StatItem key={index}>
                <StatIconWrapper>
                  <Icon size={24} color="#fe9a00" />
                </StatIconWrapper>
                <div>
                  <StatValue>{stat.value}</StatValue>
                  <StatLabel>{stat.label}</StatLabel>
                </div>
              </StatItem>
            );
          })}
        </StatsGrid>
      </EmptyBox>
    </PageContainer>
  );
}

export default AboutMePage;