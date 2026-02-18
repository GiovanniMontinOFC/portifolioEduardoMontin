import styled from "styled-components";

// Type compartilhado
type TypeStyle = "primary" | "secondary" | "filter";

// Texts
export const Title = styled.h1<{ $typeStyle?: TypeStyle }>`
  font-size: ${({ $typeStyle }) =>
    $typeStyle === "primary"
      ? "3.5rem"
      : $typeStyle === "secondary"
      ? "2.5rem"
      : "2rem"};
  
  color: ${({ $typeStyle }) =>
    $typeStyle === "primary"
      ? "#ffffff" 
      : $typeStyle === "secondary"
      ? "#fe9a00"  
      : "#0a0a0c"};
  
  text-align: center;

  @media (max-width: 1024px) {
    font-size: ${({ $typeStyle }) =>
      $typeStyle === "primary"
        ? "2.5rem"
        : $typeStyle === "secondary"
        ? "1.8rem"
        : "1.5rem"};
  }

  @media (max-width: 480px) {
    font-size: ${({ $typeStyle }) =>
      $typeStyle === "primary"
        ? "1.8rem"
        : $typeStyle === "secondary"
        ? "1.3rem"
        : "1rem"};
  }
`;

export const SubTitle = styled.h2<{ $typeStyle?: TypeStyle, $marginValue?: string, $fontWeight?: string, $fontSize?: string }>`
  font-weight: ${({ $fontWeight }) => $fontWeight ||  "800"};
  font-size: ${({ $fontSize, $typeStyle }) =>
    $fontSize
      ? $fontSize
      : $typeStyle === "primary"
      ? "1.5rem"
      : $typeStyle === "secondary"
      ? "1rem"
      : "0.5rem"};

  color: ${({ $typeStyle }) =>
    $typeStyle === "primary"
      ? "#ffffff" 
      : $typeStyle === "secondary"
      ? "#fe9a00"  
      : "#020202"};

  margin: ${({ $marginValue }) => $marginValue ?? "0"};
  text-align: center;

  @media (max-width: 1024px) {
    font-size: ${({ $fontSize, $typeStyle }) =>
      $fontSize
        ? $fontSize
        : $typeStyle === "primary"
        ? "1.2rem"
        : $typeStyle === "secondary"
        ? "0.9rem"
        : "0.4rem"};
  }

  @media (max-width: 480px) {
    font-size: ${({ $fontSize, $typeStyle }) =>
      $fontSize
        ? $fontSize
        : $typeStyle === "primary"
        ? "1rem"
        : $typeStyle === "secondary"
        ? "0.8rem"
        : "0.3rem"};
  }
`;

export const Description = styled.p<{ $typeStyle?: TypeStyle, $marginValue?: string, $textAlignValue?: string, $fontSize?: string }>`
   margin: ${({ $marginValue }) => $marginValue ?? "0.5rem 0 0 0"};
   max-width: 600px;
   text-align: ${({ $textAlignValue }) => $textAlignValue ?? "center"};
   color: ${({ $typeStyle }) => 
    $typeStyle === "primary" ? "#ffffff" : $typeStyle === "secondary" ? "#fe9a00" : "#b7b7b7"};
   font-size: ${({ $fontSize }) => $fontSize ?? "0.9rem"};

   @media (max-width: 1024px) {
     font-size: ${({ $fontSize }) => $fontSize ?? "0.8rem"};
   }

   @media (max-width: 480px) {
     font-size: ${({ $fontSize }) => $fontSize ?? "0.75rem"};
   }
`;


// Button
export const Button = styled.button<{
  $typeStyle?: TypeStyle;
  $marginValue?: string;
  $heightValue?: string;
  $widthValue?: string;
}>`
 
  background-color: ${({ $typeStyle }) =>
    $typeStyle === "primary"
      ? "#fe9a00" 
      : $typeStyle === "secondary"
      ? "transparent"  
      : $typeStyle === "filter"
      ? "#27272a"
      : "rgba(254, 154, 0, 0.1)"};

  color: ${({ $typeStyle }) =>
    $typeStyle === "primary" 
      ? "#0a0a0c"
      : $typeStyle === "filter" 
      ? "#d4d4d8"
      : "#fe9a00"};

  border: ${({ $typeStyle }) =>
    $typeStyle === "primary" || $typeStyle === "filter" ? "none" : "1px solid #fe9a00"};
  border-radius: 3rem;
  padding: 0.5rem 2rem;
  margin: ${({ $marginValue }) => $marginValue ?? "0"};
  height: ${({ $heightValue }) => $heightValue ?? "auto"};
  width: ${({ $widthValue }) => $widthValue ?? "auto"};
  font-size: 0.9rem;
  font-weight: ${({ $typeStyle }) => ($typeStyle ? "600" : "400")};
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s, box-shadow 0.3s;
  box-shadow: ${({ $typeStyle }) =>
    $typeStyle === "primary" ? "0 4px 12px rgba(0,0,0,0.25)" : "none"};
  

  &:hover {
    background-color: ${({ $typeStyle }) =>
      $typeStyle === "primary" ? "#ffac2f" : "rgba(254, 154, 0, 0.1)"};
    color: ${({ $typeStyle }) =>
      $typeStyle === "primary" ? "#0a0a0c" : "#fe9a00"};
     box-shadow: ${({ $typeStyle }) =>
    $typeStyle === "primary" ? "0 4px 12px rgba(0, 0, 0, 0.72)" : "none"};
  }
`;

export const QuickLinkButton = styled(Button)`
  background: transparent;
  border: none;
  color: #a1a1aa;
  font-size: 0.8rem;
  text-align: left;
  padding: 0;

  &:hover {
    color: #fe9a00;
  }
`;


//List
export const QuickList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: #a1a1aa;
`;
