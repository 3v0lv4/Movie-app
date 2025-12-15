import { useEffect, useState } from "react"
import axios from "axios";

type Movies = {
    id: number;
    title: string;
    vote_average: number;
    release_date: string;
    poster_path: string; 
}

type FetchMoviesState = {
    movies: Movies[];
    isLoading: boolean;
    error: string | null;
}

const useFetchMovies = () => {
    const [moviesState, setMoviesState] = useState<FetchMoviesState>({movies: [], isLoading: true, error: null});

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=8d3b0f298c1978d8bc73dc1a5968f708`);
                setMoviesState({movies: response.data.results, isLoading: false, error: null})
            }catch (error) {
                setMoviesState({movies: [], isLoading: false, error: "failed to fetch movies"})
            }
        };

        fetchMovies();
    }, []);
    return moviesState;
}

export default useFetchMovies;