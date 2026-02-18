import styled from "styled-components";

export const ContactWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  width: 50%;
  height: AUTO;

`;

export const CardForms = styled.div`
  background-color: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 1rem;
  padding: 2rem;
  width: 85%;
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

  &:hover {
    border-color: #fe9a00;
    background-color: rgba(254, 154, 0, 0.1);
  }

  svg {
    color: #a1a1aa;
    width: 24px;
    height: 24px;

    :hover & {
      color: #fe9a00;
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
`;