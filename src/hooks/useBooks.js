import { useEffect, useState } from 'react';
import { prepareBook } from '../utils/books';

let cache = null; // один запит на весь застосунок

function loadBooks() {
  cache ??= fetch('/data/books.json')
    .then((response) => {
      if (!response.ok) throw new Error(`Сервер відповів зі статусом ${response.status}`);
      return response.json();
    })
    .then((data) => data.map(prepareBook))
    .catch((error) => {
      cache = null; // дозволяємо повторну спробу
      throw error;
    });
  return cache;
}

export function useBooks() {
  const [state, setState] = useState({ books: [], loading: true, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    loadBooks()
      .then((books) => active && setState({ books, loading: false, error: null }))
      .catch((error) => active && setState({ books: [], loading: false, error }));
    return () => {
      active = false;
    };
  }, [attempt]);

  const retry = () => {
    setState({ books: [], loading: true, error: null });
    setAttempt((n) => n + 1);
  };

  return { ...state, retry };
}
