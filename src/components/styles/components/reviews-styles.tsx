import styled from "styled-components";
import { Quote } from "lucide-react";

export const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @media (min-width: 1025px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const TestimonialCard = styled.article`
  background-color: #18181b;
  border-radius: 1rem;
  padding: 2rem;
  border: 1px solid #27272a;
  transition: border-color 0.3s;

  &:hover {
    border-color: rgba(254, 154, 0, 0.5);
  }
`;

export const QuoteIcon = styled(Quote)`
  width: 2.5rem;
  height: 2.5rem;
  color: rgba(254, 154, 0, 0.3);
  margin-bottom: 1rem;
`;

export const Stars = styled.div`
  display: flex;
  gap: 0.25rem;
  margin-bottom: 1rem;
`;

export const TestimonialText = styled.p`
  color: #d4d4d8;
  margin-bottom: 1.5rem;
  font-style: italic;
`;

export const Author = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const Avatar = styled.img`
  width: 3rem;
  height: 3rem;
  border-radius: 9999px;
  object-fit: cover;
`;

export const AuthorInfo = styled.div`
  .name {
    font-weight: 500;
    color: #fff;
  }
  .role {
    font-size: 0.875rem;
    color: #a1a1aa;
  }
`;