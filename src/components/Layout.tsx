import styled from "@emotion/styled";
import { Outlet } from "react-router";
import { Footer } from "./Footer";
import { NavMenu } from "./NavMenu";

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

export default function Layout() {
  return (
    <AppContainer>
      <NavMenu />
      <Outlet />
      <Footer />
    </AppContainer>
  );
}
