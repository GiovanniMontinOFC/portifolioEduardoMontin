import { Star } from "lucide-react";
import {
  TestimonialsGrid,
  TestimonialCard,
  QuoteIcon,
  Stars,
  TestimonialText,
  Author,
  Avatar,
  AuthorInfo,
} from "../styles/components/reviews-styles.tsx";
import { PageContainer, EmptyBox } from "../styles/globals/pages-styles";
import { SubTitle, Title, Description } from "../styles/globals/global-styles";



function ReviewsPage() {
  const testimonials = [
    {
      name: "Carlos Roberto",
      role: "Cliente Regular",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      text: "Profissional excepcional! Sempre sai do corte exatamente como eu imaginei. Atendimento impecável e ambiente agradável.",
      rating: 5,
    },
    {
      name: "Marcelo Rocha",
      role: "Proprietário - Barbearia Atlanta",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
      text: "Contratamos ele para nossa equipe e foi a melhor decisão. Clientes adoram o trabalho dele e a agenda está sempre cheia.",
      rating: 5,
    },
    {
      name: "Gustavo Coyado",
      role: "Cliente Premium",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      text: "Encontrei finalmente um barbeiro que entende meu estilo. Degradê perfeito, barba alinhada. Recomendo de olhos fechados!",
      rating: 5,
    },
  ];

  return (
    <PageContainer $paddingValue="65px" $height="auto" $typeStyle="primary">
      <EmptyBox $flexDirection="column" $alignItems="center" $marginValue="0 0 2rem 0">
        <SubTitle $typeStyle="secondary">DEPOIMENTOS</SubTitle>
        <Title $typeStyle="primary">O Que Dizem Sobre Meu Trabalho</Title>
        <Description>
          A satisfação dos meus clientes é minha maior recompensa. Veja o que alguns deles têm a dizer sobre meu trabalho.
        </Description>
      </EmptyBox>

      <TestimonialsGrid>
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={index}>
            <QuoteIcon />
            <Stars>
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star
                  key={i}
                  style={{ fill: "#fe9a00", color: "#fe9a00" }}
                  size={20}
                />
              ))}
            </Stars>
            <TestimonialText>"{testimonial.text}"</TestimonialText>
            <Author>
              <Avatar src={testimonial.image} alt={testimonial.name} />
              <AuthorInfo>
                <div className="name">{testimonial.name}</div>
                <div className="role">{testimonial.role}</div>
              </AuthorInfo>
            </Author>
          </TestimonialCard>
        ))}
      </TestimonialsGrid>
      {/* <Description style={{ marginTop: "3rem", fontSize: "0.87rem" }}> Clique aqui para ver todos os feedbacks! </Description> */}
    </PageContainer>
  );
}

export default ReviewsPage;