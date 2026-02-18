import { useState } from "react";
import { Button, SubTitle } from "../styles/globals/global-styles";
import { PageContainer, EmptyBox } from "../styles/globals/pages-styles";
import { ImagesGrid, ImageWrapper, ImageItem, Overlay, CarouselContainer, CarouselTrack, CarouselItem, ResultsTitleBox } from "../styles/components/results-styles";

import corteMaraca from "../../assets/images/results/maraca.jpeg";
import luzes from "../../assets/images/results/luzes.jpeg";
import corteMullet from "../../assets/images/results/moicanMullet.jpeg";
import socialKids from "../../assets/images/results/corteSocialKids.jpeg";
import midFadeFreestyle from "../../assets/images/results/midFadeFreestyle.jpeg";
import trancaNago from "../../assets/images/results/trancaNago.png";
import barbaMedia from "../../assets/images/results/barbaMedia.png";

function ResultsPage() {
  const [selected, setSelected] = useState("Todos");

  const buttonProps = {
    $marginValue: "0.5rem 0.5rem 0.5rem 0",
    $heightValue: "2.8rem",
    $widthValue: "auto",
  };

  const buttons = ["Todos", "Cortes", "Barbas", "Degradês", "Coloração", "Tranças"];

  // Agora cada imagem tem título e categoria
  const images = [
    { category: "Cortes", src: corteMaraca, title: "Corte Maracá" },
    { category: "Cortes", src: corteMullet, title: "Moican Mullet" },
    { category: "Coloração", src: luzes, title: "Luzes" },
    { category: "Tranças", src: trancaNago, title: "Trança Nago" },
    { category: "Cortes", src: socialKids, title: "Corte Social Kids" },
    { category: "Degradês", src: midFadeFreestyle, title: "Mid Fade + Freestyle (KID)" },
    { category: "Barbas", src: barbaMedia, title: "Barba Média" },

  ];

  const imagesByCategory = {
    Todos: images,
    Cortes: images.filter((img) => img.category === "Cortes"),
    Barbas: images.filter((img) => img.category === "Barbas"),
    Degradês: images.filter((img) => img.category === "Degradês"),
    Coloração: images.filter((img) => img.category === "Coloração"),
    Tranças: images.filter((img) => img.category === "Tranças"),
  };

  const imagesToShow = imagesByCategory[selected] || [];

  return (
    <PageContainer $height="auto" $typeStyle="primary">
      <ResultsTitleBox
        $justifyContent="space-evenly"
        $flexDirection="column"
      >
        <SubTitle $typeStyle="secondary">MEU TRABALHO</SubTitle>
        <SubTitle $typeStyle="primary" style={{ fontSize: "2.5rem" }}>
          Portifólio de Resultados
        </SubTitle>

        <p style={{ textAlign: "center" }}>
          Confira alguns dos meus trabalhos mais recentes. Cada corte é único e
          personalizado para refletir a personalidade do cliente.
        </p>
      </ResultsTitleBox>

      <EmptyBox $marginValue="1rem 0 2rem 0" $justifyContent="center" $width="100%" $flexDirection="row" style={{flexWrap: "wrap", gap: "0.5rem"}}>
        {buttons.map((label) => (
          <Button
            key={label}
            {...buttonProps}
            $typeStyle={selected === label ? "primary" : "filter"}
            style={{
              alignItems: "center",
              display: "inline-flex",
              justifyContent: "center",
              padding: "0.6rem 1.5rem",
              fontSize: "0.95rem",
            }}
            onClick={() => setSelected(label)}
          >
            {label}
          </Button>
        ))}
      </EmptyBox>

      <ImagesGrid>
        {imagesToShow.map((img, index) => (
          <ImageWrapper key={index}>
            <ImageItem src={img.src} alt={img.title} />
            <Overlay>
              <h3>{img.title}</h3>
              <span>{img.category}</span>
            </Overlay>
          </ImageWrapper>
        ))}
      </ImagesGrid>

      <CarouselContainer>
        <CarouselTrack>
          {imagesToShow.map((img, index) => (
            <CarouselItem key={index}>
              <ImageWrapper>
                <ImageItem src={img.src} alt={img.title} />
                <Overlay>
                  <h3>{img.title}</h3>
                  <span>{img.category}</span>
                </Overlay>
              </ImageWrapper>
            </CarouselItem>
          ))}
        </CarouselTrack>
      </CarouselContainer>
    </PageContainer>
  );
}

export default ResultsPage;