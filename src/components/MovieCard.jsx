import React from 'react';
import { useDispatch } from 'react-redux';
import { Card, Badge } from 'react-bootstrap';
import { removeMovie } from '../store/moviesSlice';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();

  const handleDoubleClick = () => {
    dispatch(removeMovie(movie.id));
  };

  const imageUrl = movie.image?.medium || 'https://via.placeholder.com/210x295?text=No+Image';
  const rating = movie.rating?.average || 0;

  return (
    <Card 
      className="movie-card h-100"
      onDoubleClick={handleDoubleClick}
    >
      <Card.Img 
        variant="top" 
        src={imageUrl} 
        alt={movie.name}
        style={{ height: '295px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="text-truncate">{movie.name}</Card.Title>
        
        {/* Рейтинг */}
        <div className="mb-2">
          <span className="text-warning">★</span>
          <strong className="ms-1">
            {rating ? rating.toFixed(1) : 'N/A'}
          </strong>
          <span className="text-muted"> / 10</span>
        </div>

        {/* Жанры */}
        <div className="mb-3">
          {movie.genres && movie.genres.length > 0 ? (
            movie.genres.map((genre, index) => (
              <Badge 
                key={index} 
                bg="primary" 
                className="me-1 mb-1"
              >
                {genre}
              </Badge>
            ))
          ) : (
            <span className="text-muted">Нет жанров</span>
          )}
        </div>

        <small className="text-muted mt-auto fst-italic">
          Дважды кликните для удаления
        </small>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;