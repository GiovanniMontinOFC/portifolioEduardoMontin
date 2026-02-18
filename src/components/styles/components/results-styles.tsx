import styled from "styled-components";

export const ImagesGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
  padding: 2rem;
  width: 80%;
  place-content: center;
  justify-items: center;
  align-items: center;
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 90%;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.25);
  transition: transform 0.3s ease;
  margin-bottom: 1rem;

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