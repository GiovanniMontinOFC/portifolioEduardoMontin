import styled from "styled-components";

//Containers (Div/Span)
export const PageContainer = styled.div<{ 
  $flexDirection?: string, 
  $height?: string,
  $marginValue?: string, 
  $paddingValue?: string, 
  $typeStyle?: string,
  $backgroundUrl?: string
}>`
  display: flex;
  flex-direction: ${props => props.$flexDirection || "column"};
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;

  height: ${props => props.$height || '100vh'};
  max-width: 100%;
  margin: ${props => props.$marginValue || "0"};
  padding: ${props => props.$paddingValue || "65px 0 3rem 0"};
  
  background-color: ${({ $typeStyle, $backgroundUrl }) => {
    if ($backgroundUrl) return "transparent";
    return $typeStyle === "primary" ? "#09090b" : "#18181b";
  }};
  background-image: ${props => props.$backgroundUrl ? `url("${props.$backgroundUrl}")` : "none"};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  @media (max-width: 1024px) {
    padding: 65px 2rem 3rem 2rem;
    min-height: 100vh;
    height: auto;
    width: 100%;
    flex-direction: column;
    margin: 0;
    box-sizing: border-box;
  }

  @media (max-width: 480px) {
    padding: 65px 1.5rem 2rem 1.5rem;
    min-height: 100vh;
    height: auto;
    width: 100%;
    flex-direction: column;
    margin: 0;
    box-sizing: border-box;
  }
`;

export const EmptyBox = styled.span<{ 
  $justifyContent: string, 
  $alignItems?: string, 
  $flexDirection?: string, 
  $marginValue?: string, 
  $paddingValue?: string,
  $width?: string, 
  $height?: string 
}>`
    display: flex;
    justify-content: ${props => props.$justifyContent || "center"};
    align-items: ${props => props.$alignItems || "center"};
    flex-direction: ${props => props.$flexDirection || "row"};

    margin:  ${props => props.$marginValue || "0"};
    padding: ${props => props.$paddingValue || "0"};
    width: ${props => props.$width || "100%"};
    height: ${props => props.$height || "auto"};
`;


//Images
export const ImageWrapper = styled.figure`
  position: relative;
  margin: 0;
`;

export const Image = styled.img<{ $heightValue?: string }>`
  height: ${({ $heightValue }) => $heightValue ?? "70vh"};
  width: auto;
  border-radius: 20px;
  object-fit: cover;

  @media (max-width: 1024px) {
    height: 50vh;
    width: auto;
    max-width: 100%;
  }

  @media (max-width: 480px) {
    height: 35vh;
    width: auto;
    max-width: 100%;
  }
`;