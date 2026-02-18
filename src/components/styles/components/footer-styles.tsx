import styled from "styled-components";
import { Button } from "../globals/global-styles";

export const FooterContainer = styled.footer`
  background-color: #09090b;
  border-top: 1px solid #27272a;
  padding: 1.5rem;
  height: 60vh;
  display: flex;
  align-items: center;
`;

export const FooterContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
`;

export const FooterGrid = styled.div`
  display: grid;
  gap: 2rem;
  margin-bottom: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;


export const BottomBar = styled.div`
  border-top: 1px solid #27272a;
  padding-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    flex-direction: row;
  }
`;
