import express from 'express';
import cors from 'cors';
import { from, forkJoin } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import 'dotenv/config';

const app = express();

app.use(cors());

let dataArr;

app.get('/api/recent-news', (req, res) => {
  fetch(
    'https://hn.algolia.com/api/v1/search_by_date?tags=story&hitsPerPage=100',
  )
    .then((r) => r.json())
    .then((data) => {
      const out = data.hits.map((story) => ({
        title: story.title,
        by: story.author,
        children: story.children || [],
        num_comments: story.num_comments,
        story_id: story.story_id,
        score: story.points,
        time: story.created_at,
        updated_at: story.updated_at,
        url: story.url || null,
      }));
      res.json(out);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
});

app.get('/api/news/:id', (req, res) => {
  fetch(`https://hn.algolia.com/api/v1/items/${req.params.id}`)
    .then((r) => r.json())
    .then((data) => {
      res.json(data);
    });
});

app.get('/api/news1/:id', async (req, res) => {
  fetch(`https://hn.algolia.com/api/v1/items/${req.params.id}`)
    .then((r) => r.json())
    .then((data) => {
      // Рекурсивная функция для форматирования дерева
      function formatComments(children = []) {
        return children
          .filter((item) => item.text) // Отсеиваем удаленные/пустые комментарии
          .map((comment) => ({
            id: comment.id,
            author: comment.author,
            text: comment.text,
            createdAt: comment.created_at,
            replies: formatComments(comment.children), // Рекурсивно обрабатываем ответы
          }));
      }

      const commentsTree = formatComments(data.children);
      res.json(commentsTree);
    })
    .catch((error) => {
      res.status(500).json({ error: 'Ошибка при получении комментариев' });
    });
});

app.listen(process.env.PORT);
