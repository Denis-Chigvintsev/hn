import { BrowserRouter } from 'react-router-dom';
import Header from './Components/Header/Header';
import Main from './Components/Main/Main';
import { Flex } from '@mantine/core';
import { Footer } from './Components/Footer/Footer';

function App() {
  return (
    <Flex direction='column' justify='space-between' h='100dvh'>
      <BrowserRouter>
        <Header />
        <Main />
        <Footer />
      </BrowserRouter>
    </Flex>
  );
}
export default App;
