import { createGlobalStyle } from "styled-components";

interface GlobalStyleProps {
    route: string
}

export const GlobalStyle = createGlobalStyle<GlobalStyleProps>`
  html, body {
    height: 100%;
    margin: 0;
  }

  /* Применяем стили только для определенного маршрута */
  body {
    ${({ route }) => route === '/' && `
      overflow: hidden; /* Отключаем скролл для конкретного маршрута */
    `}
  }
`;