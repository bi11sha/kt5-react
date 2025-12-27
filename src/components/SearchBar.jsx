import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, InputGroup } from 'react-bootstrap';
import { setSearchQuery } from '../store/moviesSlice';

const SearchBar = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.movies.searchQuery);

  const handleSearch = (event) => {
    dispatch(setSearchQuery(event.target.value));
  };

  return (
    <div className="mb-4">
      <InputGroup size="lg" className="mx-auto" style={{ maxWidth: '600px' }}>
        <InputGroup.Text>🔍</InputGroup.Text>
        <Form.Control
          type="text"
          placeholder="Поиск фильмов по названию..."
          value={searchQuery}
          onChange={handleSearch}
        />
      </InputGroup>
    </div>
  );
};

export default SearchBar;