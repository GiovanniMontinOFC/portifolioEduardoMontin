import { Nav, NavList, NavItem } from "../styles/components/header-styles";
import { Button } from "../styles/globals/global-styles";
import { Link } from "react-scroll";

const Navigation = () => {
  return (
    <Nav>
      <NavList>
        <NavItem>
          <Link to="sobre" smooth={true} duration={1000}>Sobre</Link>
        </NavItem>
        <NavItem>
          <Link to="portifolio" smooth={true} duration={1000}>Portifólio</Link>
        </NavItem>
        <NavItem>
          <Link to="servicos" smooth={true} duration={1000}>Serviços</Link>
        </NavItem>
        <NavItem>
          <Link to="depoimentos" smooth={true} duration={1000}>Depoimentos</Link>
        </NavItem>
        <NavItem>
          <Link to="contato" smooth={true} duration={1000}>
            <Button $typeStyle="primary">Contato</Button>
          </Link>
        </NavItem>
      </NavList>
    </Nav>
  );
};

export default Navigation;