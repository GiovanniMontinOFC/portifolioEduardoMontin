import { useState } from "react";
import { Nav, NavList, NavItem, Hamburger, Overlay } from "../styles/components/header-styles";
import { Button } from "../styles/globals/global-styles";
import { Link } from "react-scroll";

const Navigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <Nav>
      <Hamburger $open={open} onClick={() => setOpen(!open)}>
        <span />
        <span />
        <span />
      </Hamburger>

      <Overlay $open={open} onClick={() => setOpen(false)} />

      <NavList $open={open}>
        <NavItem>
          <Link to="sobre" smooth={true} duration={1000} onClick={() => setOpen(false)}>Sobre</Link>
        </NavItem>
        <NavItem>
          <Link to="portifolio" smooth={true} duration={1000} onClick={() => setOpen(false)}>Portifólio</Link>
        </NavItem>
        <NavItem>
          <Link to="servicos" smooth={true} duration={1000} onClick={() => setOpen(false)}>Serviços</Link>
        </NavItem>
        <NavItem>
          <Link to="depoimentos" smooth={true} duration={1000} onClick={() => setOpen(false)}>Depoimentos</Link>
        </NavItem>
        <NavItem>
          <Link to="contato" smooth={true} duration={1000} onClick={() => setOpen(false)}>
            <Button $typeStyle="primary">Contato</Button>
          </Link>
        </NavItem>
      </NavList>
    </Nav>
  );
};

export default Navigation;