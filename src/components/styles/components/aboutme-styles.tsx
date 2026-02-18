// aboutme-styles.ts
import styled from "styled-components";

export const AboutPageWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 80vh;
  padding: 65px 0 65px 0;
  margin: 55px 100px;
  gap: 2rem;

  @media (max-width: 1024px) {
    flex-direction: column;
    height: auto;
    margin: 0;
    padding: 65px 2rem 3rem 2rem;
    gap: 1.5rem;
    box-sizing: border-box;
  }

  @media (max-width: 480px) {
    padding: 65px 1.5rem 2rem 1.5rem;
    box-sizing: border-box;
  }
`;

export const AboutTextBox = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  width: auto;
  height: auto;
  margin: 0;

  @media (max-width: 1024px) {
    width: 100%;
    text-align: center;
    align-items: center;
    justify-content: center;
    margin-top: 0;
    box-sizing: border-box;
  }

  @media (max-width: 480px) {
    width: 100%;
    text-align: center;
    box-sizing: border-box;
  }
`;

export const ExpertiseBadge = styled.figcaption`
  position: absolute;
  bottom: -20px;
  right: -20px;
  background-color: #fe9a00;
  color: #0a0a0c;
  padding: 1rem 2rem;
  border-radius: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
`;

export const ExpertiseValue = styled.span`
  font-size: 2rem;
  font-weight: bold;
  display: block;
`;

export const ExpertiseLabel = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  display: block;
`;

export const StatsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-top: 1.5rem;
`;

export const StatItem = styled.article`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const StatIconWrapper = styled.div`
  background-color: rgba(254, 154, 0, 0.1);
  padding: 0.75rem;
  border-radius: 0.5rem;
`;

export const StatValue = styled.div`
  font-size: 1.25rem;
  font-weight: bold;
  color: #ffffff;
`;

export const StatLabel = styled.div`
  font-size: 0.875rem;
  color: #b7b7b7;
`;