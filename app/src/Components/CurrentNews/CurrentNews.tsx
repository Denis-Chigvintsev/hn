/* eslint-disable @typescript-eslint/no-explicit-any */
import { Anchor, Paper, Text, Title } from '@mantine/core';
import classes from './CurrentNews.module.css';
import { currentNewsStore } from '../../store/currentNewsStore';
import { useState, useEffect } from 'react';
import Comments from '../Comments/Comments';
import { commentsStore } from '../../store/commentsStore';
import image from '../../assets/bg-card.png';

export function CurrentNews() {
  const [currentNews, setCurrentNews] = useState<any>(null);
  const [comments, setComments] = useState<any>(null);
  const [loadInitial, setLoadInitial] = useState<any>(true);

  useEffect(() => {
    const currentNewsStore$ = currentNewsStore
      .getStore()
      .subscribe((currentNews) => {
        setCurrentNews(currentNews);
      });
    return () => currentNewsStore$.unsubscribe();
  }, []);

  useEffect(() => {
    if (currentNews?.story_id) {
      fetch(`/api/news/${currentNews.story_id}`)
        .then((r) => r.json())
        .then((data) => {
          function formatComments(children = []): any {
            return children
              .filter((item: any) => item.text) // Отсеиваем удаленные/пустые комментарии
              .map((comment: any) => ({
                id: comment.id,
                author: comment.author,
                text: comment.text,
                createdAt: comment.created_at,
                replies: formatComments(comment.children), // Рекурсивно обрабатываем ответы
              }));
          }
          commentsStore.setStore(formatComments(data.children));
        })
        .catch((err) => console.log(err))
        .finally(() => {
          setLoadInitial(false);
        });
    }
  }, [currentNews?.story_id]);

  useEffect(() => {
    const commentsStore$ = commentsStore.getStore().subscribe((comments) => {
      setComments(comments);
    });
    return () => commentsStore$.unsubscribe();
  }, []);

  useEffect(() => {
    setInterval(() => {
      if (currentNews?.story_id) {
        fetch(`/api/news/${currentNews.story_id}`)
          .then((r) => r.json())
          .then((data) => {
            function formatComments(children = []): any {
              return children
                .filter((item: any) => item.text) // Отсеиваем удаленные/пустые комментарии
                .map((comment: any) => ({
                  id: comment.id,
                  author: comment.author,
                  text: comment.text,
                  createdAt: comment.created_at,
                  replies: formatComments(comment.children), // Рекурсивно обрабатываем ответы
                }));
            }
            commentsStore.setStore(formatComments(data.children));
          })
          .catch((err) => console.log(err))
          .finally(() => {});
      }
    }, 60 * 1000);
  }, []);

  return (
    <Paper
      shadow='md'
      p='xl'
      radius='md'
      className={classes.card}
      style={{
        backgroundImage: `url(${image})`,
        border: '1px solid black',
      }}
    >
      <div>
        {currentNews?.type && (
          <Text className={classes.type}>{currentNews.type}</Text>
        )}
        {currentNews?.title && (
          <Title className={classes.title}>{currentNews.title}</Title>
        )}

        {currentNews?.by && (
          <Text className={classes.by}>author: {currentNews.by}</Text>
        )}
        {currentNews?.url && (
          <Anchor
            className={classes.url}
            size='xs'
            href={currentNews.url}
            target='_blank'
            underline='hover'
          >
            {currentNews.url}
          </Anchor>
        )}
      </div>
      {currentNews?.time && (
        <Text className={classes.date} size='xs'>
          published: {new Date(currentNews.time).toLocaleString()}
        </Text>
      )}
      {currentNews?.score && (
        <Text className={classes.score} size='xs'>
          score: {currentNews.score}
        </Text>
      )}
      {currentNews?.text && (
        <Text className={classes.text}>text: {currentNews.text}</Text>
      )}

      {loadInitial ? <>loading...</> : <Comments comments={comments} />}
    </Paper>
  );
}
