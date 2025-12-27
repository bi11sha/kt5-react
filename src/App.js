import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row, Col, Spinner, Alert, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import { fetchMovies } from './store/moviesSlice';
import MovieCard from './components/MovieCard';
import SearchBar from './components/SearchBar';

function App() {
  const dispatch = useDispatch();
  const { filteredMovies, status, error } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchMovies());
  };

  return (
    <Container className="py-4">
      {/* Заголовок */}
      <div className="text-center mb-4">
        <h1 className="display-4 mb-3">🎬 Каталог фильмов</h1>
        <Button 
          variant="outline-primary" 
          onClick={handleRefresh}
          disabled={status === 'loading'}
        >
          🔄 Обновить
        </Button>
      </div>

      {/* Поиск */}
      {status === 'success' && <SearchBar />}

      {/* Состояние загрузки */}
      {status === 'loading' && (
        <div className="text-center mt-5">
          <Spinner animation="border" role="status" variant="primary" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Загрузка...</span>
          </Spinner>
          <h4 className="mt-3">Загрузка фильмов...</h4>
        </div>
      )}

      {/* Состояние ошибки */}
      {status === 'error' && (
        <Alert variant="danger" className="mt-4">
          <Alert.Heading>Ошибка загрузки фильмов</Alert.Heading>
          <p>{error}</p>
        </Alert>
      )}

      {/* Список фильмов */}
      {status === 'success' && (
        <>
          <h5 className="mb-3">Найдено фильмов: {filteredMovies.length}</h5>
          
          {filteredMovies.length === 0 ? (
            <Alert variant="info">
              По вашему запросу ничего не найдено
            </Alert>
          ) : (
            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
              {filteredMovies.map((movie) => (
                <Col key={movie.id}>
                  <MovieCard movie={movie} />
                </Col>
              ))}
            </Row>
          )}
        </>
      )}
    </Container>
  );
}

export default App;