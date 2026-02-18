import styled from "styled-components";
import { Button } from "../globals/global-styles";

export const FooterContainer = styled.footer`
  background-color: #09090b;
  border-top: 1px solid #27272a;
  padding: 2rem 1.5rem;
  height: auto;
  min-height: 50vh;
  display: flex;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
`;

export const FooterContent = styled.div`
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
  padding: 0 1rem;
  box-sizing: border-box;
`;

export const FooterGrid = styled.div`
  display: grid;
  gap: 2rem;
  margin-bottom: 2rem;
  width: 100%;
  box-sizing: border-box;

  @media (min-width: 1025px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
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
