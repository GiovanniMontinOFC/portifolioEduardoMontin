import styled from "styled-components";

export const ResultsTitleBox = styled.div<{
  $justifyContent?: string;
  $flexDirection?: string;
}>`
  display: flex;
  justify-content: ${props => props.$justifyContent || "flex-start"};
  flex-direction: ${props => props.$flexDirection || "row"};
  align-items: center;
  width: 50vw;
  margin: 0 4%;
  height: 30vh;
  box-sizing: border-box;

  @media (max-width: 1024px) {
    width: 100%;
    margin: 0;
    height: auto;
    padding: 0 1rem;
  }

  @media (max-width: 480px) {
    width: 100%;
    margin: 0;
    height: auto;
    padding: 0 1rem;
  }
`;

export const ImagesGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
  padding: 0;
  width: 80%;
  place-content: center;
  justify-items: center;
  align-items: center;

  @media (max-width: 1024px) {
    width: 100%;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    padding: 0 1rem;
    box-sizing: border-box;
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

export const CarouselContainer = styled.div`
  display: none;
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 1.5rem 0;
  scrollbar-width: none;
  -ms-overflow-style: none;
  box-sizing: border-box;
  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 600px) {
    display: flex;
    justify-content: center;
  }
`;

export const CarouselTrack = styled.div`
  display: flex;
  gap: 1rem;
  padding: 0 1rem;  
  flex-wrap: nowrap;
  justify-content: center;
`;

export const CarouselItem = styled.div`
  flex: 0 0 85%;
  min-width: 85%;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.25);
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.25);
  transition: transform 0.3s ease;
  margin-bottom: 0;
  box-sizing: border-box;

  &:hover {
    transform: scale(1.10);
  }

  &:hover div {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const ImageItem = styled.img`
  width: 100%;
  height: 65vh;   
  object-fit: cover;
  display: block;
  
  @media (max-width: 768px) {
    height: 45vh;
  }
  
  @media (max-width: 600px) {
    height: 50vh;
  }
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.85),
    rgba(0, 0, 0, 0.5),
    transparent
  );
  opacity: 0;
  transition: opacity 0.3s ease;

  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1rem;
  color: #fff;

  h3 {
    font-size: 1.3rem;   /* aumentei o tamanho */
    font-weight: bold;
    margin: 0 0 0.25rem 0;
  }

  span {
    font-size: 0.85rem;  /* ajustei para ficar mais leve */
    color: #fbbf24;      /* amarelo amber */
    text-transform: uppercase;
    font-weight: 500;
  }
`;