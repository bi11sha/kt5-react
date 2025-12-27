import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Асинхронный thunk для загрузки фильмов
export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://api.tvmaze.com/shows');
      
      if (!response.ok) {
        throw new Error('Ошибка сети');
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    movies: [],
    filteredMovies: [],
    searchQuery: '',
    status: 'idle', // idle | loading | success | error
    error: null,
  },
  reducers: {
    // Удаление фильма
    removeMovie: (state, action) => {
      state.movies = state.movies.filter(movie => movie.id !== action.payload);
      state.filteredMovies = state.filteredMovies.filter(
        movie => movie.id !== action.payload
      );
    },
    // Поиск фильмов
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      
      if (action.payload === '') {
        state.filteredMovies = state.movies;
      } else {
        state.filteredMovies = state.movies.filter(movie =>
          movie.name.toLowerCase().includes(action.payload.toLowerCase())
        );
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.status = 'success';
        state.movies = action.payload;
        state.filteredMovies = action.payload;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload || 'Неизвестная ошибка';
      });
  },
});

export const { removeMovie, setSearchQuery } = moviesSlice.actions;
export default moviesSlice.reducer;