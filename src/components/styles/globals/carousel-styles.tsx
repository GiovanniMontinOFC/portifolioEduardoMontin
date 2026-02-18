import styled from "styled-components";

export const CarouselContainer = styled.div`
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 1rem 0 2rem 0;
  border-bottom: 1px solid #cccccc2f;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE 10+ */
  &::-webkit-scrollbar {
    display: none; /* Chrome/Safari */
  }
`;

export const CarouselTrack = styled.div`
  display: flex;
  gap: 1.5rem;
  padding: 0 1rem;
`;