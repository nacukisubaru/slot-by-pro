import { AppRouter } from "app/routers"
import { Providers } from "app/providers"
import { GlobalStyle } from "app/styles";

function App() {
  return (
    <>
    <GlobalStyle />
      <Providers>
          <AppRouter />
      </Providers>
    </>
  )
}

export default App
