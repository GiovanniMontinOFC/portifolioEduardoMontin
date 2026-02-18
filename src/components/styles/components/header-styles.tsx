import styled from "styled-components";

// Navegação
export const Nav = styled.nav`
  padding: 1rem;
`;

export const NavList = styled.ul`
  list-style: none;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 2rem;
`;

export const NavItem = styled.li`
  color: white;
  cursor: pointer;
  &:hover {
    color: #ccc;
  }
`;

// Header
export const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 3rem;
  background-color: #0a0a0c;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  height: 65px;
  box-shadow: 0 3px 4px rgba(43, 43, 43, 0.1);
`;

export const Logo = styled.h1`
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
`;

