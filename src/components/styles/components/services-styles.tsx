// services-styles.ts
import styled from "styled-components";

export const ServiceCard = styled.article`
  flex: 0 0 280px; 
  background-color: #313131;
  border: 1px solid #2d2d2f;
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
  box-sizing: border-box;

  &:hover {
    border-color: #fe9a00;
    background-color: #202022;
  }

  @media (max-width: 1024px) {
    flex: 0 0 calc(50% - 1rem);
  }

  @media (max-width: 480px) {
    flex: 0 0 100%;
    padding: 1.5rem;
  }
`;

export const ServiceIconWrapper = styled.div`
  background-color: rgba(254, 154, 0, 0.1);
  width: 64px;
  height: 64px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem auto;
`;

export const ServiceDescription = styled.p`
  font-size: 0.95rem;
  color: #b7b7b7;
  margin-bottom: 1rem;
  margin-left: auto;
  margin-right: auto;
`;


export const AdditionalInfoBox = styled.aside`
  margin-top: 3rem;
  background: linear-gradient(
    to right,
    rgba(228, 143, 16, 0.1),
    rgba(255, 169, 39, 0.1)
  );
  border-radius: 25px;
  border: 1px solid rgba(247, 160, 30, 0.3);
  padding: 2rem;
  text-align: center;
  width: 90%;
  box-sizing: border-box;

  @media (max-width: 1024px) {
    width: 100%;
    padding: 1.5rem;
  }

  @media (max-width: 480px) {
    width: 100%;
    padding: 1rem;
  }
`;

