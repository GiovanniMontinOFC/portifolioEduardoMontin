import styled from "styled-components";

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
  box-sizing: border-box;
  user-select: none;
  -webkit-user-select: none;

  @media (max-width: 1024px) {
    padding: 1rem;
    width: 100%;
    box-sizing: border-box;
  }
`;

export const Nav = styled.nav`
  padding: 1rem;
  position: relative;
`;

export const Overlay = styled.div<{ $open: boolean }>`
  display: ${({ $open }) => ($open ? "block" : "none")};
  position: fixed;
  top: 65px;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(2px);
  transition: opacity 0.3s ease-in-out;
  z-index: 999;
`;

export const NavList = styled.ul<{ $open: boolean }>`
  list-style: none;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 2rem;

  @media (max-width: 1024px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
    position: fixed;
    top: 65px;
    right: 0;
    background-color: #111;
    width: 250px;
    height: auto;
    padding: 2rem 1.5rem;
    transition: transform 0.3s ease-in-out;
    transform: ${({ $open }) => ($open ? "translateX(0)" : "translateX(100%)")};
    box-shadow: -2px 0 8px rgba(0,0,0,0.4);
    z-index: 1000;
  }
`;

export const NavItem = styled.li`
  color: white;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: color 0.2s ease;

  &:hover {
    color: #fe9a00;
  }
`;

export const Hamburger = styled.div<{ $open: boolean }>`
  display: none;
  cursor: pointer;
  flex-direction: column;
  gap: 5px;
  z-index: 1100;

  span {
    width: 28px;
    height: 3px;
    background: white;
    border-radius: 2px;
    transition: 0.3s;
    transform-origin: 1px;

    &:nth-child(1) {
      transform: ${({ $open }) => ($open ? "rotate(45deg)" : "rotate(0)")};
    }
    &:nth-child(2) {
      opacity: ${({ $open }) => ($open ? "0" : "1")};
      transform: ${({ $open }) => ($open ? "translateX(20px)" : "translateX(0)")};
    }
    &:nth-child(3) {
      transform: ${({ $open }) => ($open ? "rotate(-45deg)" : "rotate(0)")};
    }
  }

  @media (max-width: 1024px) {
    display: flex;
  }
`;

export const Logo = styled.h1`
  color: white;
  font-size: 1.5rem;
  font-weight: bold;

  @media (max-width: 1024px) {
    font-size: 1.2rem;
  }
`;