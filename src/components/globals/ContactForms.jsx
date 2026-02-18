import { useState } from "react";
import { Send } from "lucide-react";
import emailjs from "emailjs-com";
import { SubTitle, Button } from "../styles/globals/global-styles";
import {
  ContactWrapper,
  CardForms,
  Label,
  Input,
  Select,
  Textarea,
} from "../styles/components/contact-styles";

export default function ContactForms() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    type: "cliente",
    message: "",
  });

  const validateForm = () => {
    const { name, email, phone, message } = formData;

    if (!name.trim()) return "O nome é obrigatório.";
    if (!email.includes("@")) return "Digite um email válido.";
    if (phone && !/^\(\d{2}\)\s\d{4,5}-\d{4}$/.test(phone)) {
      return "Digite o telefone no formato (11) 98765-4321.";
    }
    if (!message.trim()) return "A mensagem é obrigatória.";

    return null;
  };

  const sendEmail = () => {
    emailjs
      .send(
         import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          type: formData.type,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        (response) => {
          alert("Mensagem enviada com sucesso!");
          console.log("Email enviado:", response.status, response.text);
          setFormData({
            name: "",
            email: "",
            phone: "",
            type: "cliente",
            message: "",
          });
        },
        (err) => {
          alert("Erro ao enviar mensagem. Tente novamente.");
          console.error("Erro:", err);
        }
      );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      alert(error);
      return;
    }
    sendEmail();
  };

  return (
    <ContactWrapper>
      <CardForms>
        <SubTitle $typeStyle="primary" $marginValue="0 0 1.5rem 0">
          Envie uma Mensagem
        </SubTitle>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1.5rem" }}>
          {/* Inputs iguais ao seu código */}
          <div>
            <Label>Nome Completo *</Label>
            <Input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Seu nome"
            />
          </div>

          <div
            style={{
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: "1fr 1fr",
            }}
          >
            <div>
              <Label>Email *</Label>
              <Input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <Label>Telefone</Label>
              <Input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="(11) 99999-9999"
              />
            </div>
          </div>

          <div>
            <Label>Eu Sou *</Label>
            <Select
              required
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
            >
              <option value="cliente">Cliente (Quero Agendar)</option>
              <option value="barbearia">Barbearia (Quero Contratar)</option>
              <option value="outro">Outro</option>
            </Select>
          </div>

          <div>
            <Label>Mensagem *</Label>
            <Textarea
              required
              rows={5}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Conte-me mais sobre o que você precisa..."
            />
          </div>

          <Button
            $typeStyle="primary"
            $widthValue="100%"
            $heightValue="3rem"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
            }}
            type="submit"
          >
            <Send size={20} style={{ margin: "0px 10px" }} />
            Enviar Mensagem
          </Button>
        </form>
      </CardForms>
    </ContactWrapper>
  );
}