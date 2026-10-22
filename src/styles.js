import styled from "styled-components";

export const Container = styled.main`
  width: 100vw;
  height: 100vh;
  background: radial-gradient(circle at 50% 20%, #1e2230 0%, #0a0b10 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
`;

export const Content = styled.section`
  background: rgba(18, 20, 29, 0.95);
  width: 100%;
  max-width: 360px;
  border-radius: 32px;
  padding: 24px;
  box-shadow: 
    0 25px 60px -15px rgba(0, 0, 0, 0.7),
    0 0 0 1px rgba(255, 255, 255, 0.08),
    inset 0 1px 1px rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  backdrop-filter: blur(16px);
`;

export const Row = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
`;
