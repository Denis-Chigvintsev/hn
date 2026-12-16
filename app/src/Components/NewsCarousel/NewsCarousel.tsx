/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Carousel } from '@mantine/carousel';
import { useMediaQuery } from '@mantine/hooks';
import { Title, useMantineTheme, Text, Flex, Loader } from '@mantine/core';

import classes from './NewsCarousel.module.css';

import { dataStore } from '../../store/dataStore';
import { useState, useEffect, startTransition, useRef } from 'react';
import { Link } from 'react-router-dom';
import { currentNewsStore } from '../../store/currentNewsStore';
import { currentSlideStore } from '../../store/currentSlideStore';
import { loadingStore } from '../../store/loadingStore';
import {} from '../../assets/bg-card.png';

interface CardProps {
  title: string;
  score: string;
  by: string;
  time: number;
  text: string;
  url: string;
  type: string;
  story_id: number;
  children: number[];
  idx: number;
}

import image from '../../assets/bg-card.png';

function Card({
  title,
  score,
  by,
  time,
  url,
  type,
  story_id,
  children,
  idx,
}: CardProps) {
  return (
    <Link
      to='/current-news'
      onClick={() => {
        currentNewsStore.setStore({
          title,
          score,
          by,
          time,
          url,
          type,
          story_id,
          children,
          idx,
        });
        //currentSlideStore.setStore(idx);
      }}
    >
      <Flex
        p='xs'
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          cursor: 'pointer',
          border: '1px  solid black',
        }}
        className={classes.card}
        direction={'column'}
        justify={'space-between'}
      >
        <div>
          <Title order={6} className={classes.title}>
            {title}
          </Title>
          <Text className={classes.author} size='xs'>
            by: {by}
          </Text>
          <Text className={classes.date} size='xs'>
            published: {new Date(time).toLocaleString()}
          </Text>
        </div>
        <div>
          <Text className={classes.rating} size='xs'>
            raiting: {score}
          </Text>
          <Text className={classes.date} size='xs'>
            comments number : {children.length}
          </Text>
          <Text className={classes.date} size='xs'>
            story number: {idx + 1}
          </Text>
        </div>
      </Flex>
    </Link>
  );
}
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
export function NewsCarousel() {
  const theme = useMantineTheme();
  const mobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

  const wheelGestures = useRef(
    WheelGesturesPlugin({
      // Optional: force vertical mouse wheel scrolling ('y') to move a horizontal carousel
      forceWheelAxis: 'y',
    }),
  );

  const [data, setData] = useState<any>([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sub$ = loadingStore.getStore().subscribe((data) => {
      setLoading(data);
    });
    return () => {
      sub$.unsubscribe();
      loadingStore.setStore(false);
    };
  }, []);

  useEffect(() => {
    const sub$ = dataStore.getStore().subscribe((data) => {
      setData(data);
    });
    return () => sub$.unsubscribe();
  }, []);

  useEffect(() => {
    const sub$ = currentSlideStore.getStore().subscribe((data) => {
      setCurrentSlide(data);
    });
    return () => sub$.unsubscribe();
  }, []);

  useEffect(() => {
    const intervalId = setInterval(() => {
      fetch('/api/recent-news')
        .then((res) => res.json())
        .then((data) => {
          dataStore.setStore(data);
        });
    }, 60 * 1000);

    return () => clearInterval(intervalId);
  }, []);

  const slides = data.map((item: any, idx: any) => (
    <Carousel.Slide key={idx}>
      <Card {...item} idx={idx} />
    </Carousel.Slide>
  ));

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Loader size={'lg'} />
      </div>
    );
  }
  return (
    <Carousel
      slideSize={{ base: '100%', sm: '12.5%' }}
      slideGap={{ base: 'xl', sm: 2 }}
      emblaOptions={{
        align: 'start',
        slidesToScroll: mobile ? 1 : 8,
        duration: 25,
        dragFree: true,
        loop: true,
      }}
      withControls={true}
      initialSlide={currentSlide}
      onSlideChange={(index) => {
        startTransition(() => {
          currentSlideStore.setStore(index);
        });
      }}
      // eslint-disable-next-line react-hooks/refs
      plugins={[wheelGestures.current]}
    >
      {slides}
    </Carousel>
  );
}
