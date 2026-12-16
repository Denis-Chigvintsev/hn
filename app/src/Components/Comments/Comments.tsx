/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from 'react';
import { ActionIcon, Flex, Stack, Text, Tooltip } from '@mantine/core';
import classes from './Comments.module.css';

export function Comments({ comments }: { comments: any[] }) {
  const [isCollapsed, setIsCollapsed] = useState(true);

  if (!comments?.length) {
    return (
      <Flex>
        <Text c='dimmed'>No Comments arrived yet.</Text>
        <Refresh />
      </Flex>
    );
  }

  // Если свернуто — берем только первый элемент, иначе — весь массив
  const visibleComments = isCollapsed ? [comments[0]] : comments;

  return (
    <>
      <Flex mt={'md'}>
        <Tooltip
          label='Double click on the comment below to pop'
          position='right'
          withArrow
          arrowPosition='center'
          c={'dark'}
          bg={'white.0'}
          style={{ border: '1px solid light-grey' }}
        >
          <strong className={classes.Comments}>Comments:</strong>
        </Tooltip>

        <Refresh />
      </Flex>

      <Stack gap='sm'>
        {visibleComments.map((comment) => (
          <div
            onDoubleClick={() => {
              setIsCollapsed((prev) => !prev);
            }}
          >
            <CommentItem key={comment.id} comment={comment} />
          </div>
        ))}
      </Stack>
    </>
  );
}
import DOMPurify from 'dompurify';
import { IconRefresh } from '@tabler/icons-react';
import { commentsStore } from '../../store/commentsStore';
import { currentNewsStore } from '../../store/currentNewsStore';
function CommentItem({ comment }: { comment: any }) {
  return (
    <div>
      <Text size='sm'>
        <strong className={classes.author}>{comment.author}</strong>:
        {DOMPurify.sanitize(comment.text)}
        <br />
        <Text span size='xs'>
          {new Date(comment.createdAt).toLocaleString()}
        </Text>
      </Text>
    </div>
  );
}

export default Comments;

function Refresh() {
  const [currentNews, setCurrentNews] = useState<any>(null);
  const [loading, setLoading] = useState<any>(false);

  useEffect(() => {
    const currentNewsStore$ = currentNewsStore
      .getStore()
      .subscribe((currentNews) => {
        setCurrentNews(currentNews);
      });
    return () => currentNewsStore$.unsubscribe();
  }, []);

  return (
    <Tooltip
      label='Refresh comments list'
      styles={{
        tooltip: {
          backgroundColor: 'var(--mantine-color-gray-1)', // or 'var(--mantine-color-blue-light)'
          color: 'var(--mantine-color-gray-7)', // or 'var(--mantine-color-blue-light-color)'
          border: '1px solid var(--mantine-color-gray-3)',
          fontWeight: 400,
        },
      }}
    >
      <ActionIcon
        variant='white'
        color='blue'
        loading={loading}
        onClick={() => {
          setLoading(true);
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
              setLoading(false);
            });
        }}
      >
        <IconRefresh size={20} />
      </ActionIcon>
    </Tooltip>
  );
}
