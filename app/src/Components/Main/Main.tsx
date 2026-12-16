import { Route, Routes } from 'react-router-dom';
import { NewsCarousel } from '../NewsCarousel/NewsCarousel';
import { CurrentNews } from '../CurrentNews/CurrentNews';
import { useState, useEffect } from 'react';
import { currentNewsStore } from '../../store/currentNewsStore';
function Main() {
  const [currentNews, setCurrentNews] = useState(null);
  useEffect(() => {
    const currentNewsStore$ = currentNewsStore
      .getStore()
      .subscribe((currentNews) => {
        setCurrentNews(currentNews);
      });
    return () => currentNewsStore$.unsubscribe();
  }, []);

  return (
    <main>
      <Routes>
        <Route path='/' element={<NewsCarousel />} />
        <Route
          path='current-news'
          element={currentNews ? <CurrentNews /> : <NewsCarousel />}
        />
        <Route path='*' element={<NewsCarousel />} />
      </Routes>
    </main>
  );
}

export default Main;
