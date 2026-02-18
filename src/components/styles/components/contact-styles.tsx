import styled from "styled-components";

export const ContactWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  width: 50%;
  height: AUTO;
  gap: 2rem;

  @media (max-width: 1024px) {
    width: 100%;
    flex-direction: column;
    gap: 1.5rem;
    box-sizing: border-box;
    padding: 2rem 0;
  }

  @media (max-width: 480px) {
    width: 100%;
    flex-direction: column;
    gap: 1.5rem;
    box-sizing: border-box;
    padding: 2rem 0;
  }
`;

export const CardForms = styled.div`
  background-color: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 1rem;
  padding: 2rem;
  width: 100%;
  max-width: 500px;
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

export const Label = styled.label`
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #d4d4d8;
  margin-bottom: 0.5rem;
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  background-color: #18181b;
  border: 1px solid #3f3f46;
  border-radius: 0.5rem;
  color: #fff;

  &:focus {
    outline: none;
    border-color: #fe9a00;
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 0.75rem 1rem;
  background-color: #18181b;
  border: 1px solid #3f3f46;
  border-radius: 0.5rem;
  color: #fff;

  &:focus {
    outline: none;
    border-color: #fe9a00;
  }
`;

export const Textarea = styled.textarea`
  width: 100%;
  padding: 0.75rem 1rem;
  background-color: #18181b;
  border: 1px solid #3f3f46;
  border-radius: 0.5rem;
  color: #fff;
  resize: none;

  &:focus {
    outline: none;
    border-color: #fe9a00;
  }
`;

/* Contact Info */
export const InfoCard = styled.a`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background-color: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 0.75rem;
  transition: border-color 0.2s, background-color 0.2s;

  &:hover {
    border-color: #fe9a00;
    background-color: rgba(254, 154, 0, 0.05);
  }
`;

export const IconWrapper = styled.div`
  background-color: rgba(254, 154, 0, 0.1);
  padding: 0.75rem;
  border-radius: 0.5rem;

  svg {
    color: #fe9a00;
    width: 24px;
    height: 24px;
  }
`;

export const InfoText = styled.div`
  display: flex;
  flex-direction: column;

  span {
    font-size: 0.875rem;
    color: #a1a1aa;
    margin-bottom: 0.25rem;
  }

  strong {
    color: #fff;
    font-weight: 500;
  }
`;

export const SocialLink = styled.a`
  background-color: #27272a;
  padding: 1rem;
  border-radius: 0.75rem;
  border: 1px solid #3f3f46;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  user-select: none;
  -webkit-user-select: none;

  &:hover {
    border-color: #fe9a00;
    background-color: rgba(254, 154, 0, 0.1);
  }

  svg {
    color: #a1a1aa;
    width: 24px;
    height: 24px;
    transition: color 0.2s;

    :hover & {
      color: #fe9a00;
    }
  }

  @media (max-width: 480px) {
    padding: 0.75rem;
    
    svg {
      width: 20px;
      height: 20px;
    }
  }
`;

export const InfoBox = styled.div`
  background-color: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 1rem;
  padding: 2rem;
  color: #d4d4d8;

  p {
    margin: 0.5rem 0;
  }

  small {
    color: #a1a1aa;
    display: block;
    margin-top: 1rem;
  }

  @media (max-width: 1024px) {
    margin-bottom: 3.5rem;
  }
`;