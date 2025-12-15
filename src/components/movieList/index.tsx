import React, { Fragment,} from "react";
import  useFetchMovies  from "../../hooks/useFetchMovies";
import Header from "../Header";

const MovieList = () => {
    const {movies, isLoading, error} = useFetchMovies();

    const renderMovies = () => (

        <section>
            {movies.map((movie) => {
                const {title, id, release_date, vote_average, poster_path} = movie;

                return (
                    <article key={id}>
                        <h3>{title}</h3>
                        <p>Fecha de lanzamiento: {release_date}</p>
                        <p>Puntuacion de los usuarios: {vote_average}</p>
                        <img src={`https://image.tmdb.org/t/p/w200${poster_path}`} alt={title} />
                    </article>
                );
            })}
        </section>
    )

    const renderContent = () => {
        if (isLoading) return <p>Loading...</p>;
        if (error) return <p>Error al cargar las peliculas</p>;
        return renderMovies();
    };

    return (
        <Fragment>
            <Header appName="CinemaApp"/>
            <h2>Peliculas</h2>
            {renderContent()}
        </Fragment>
    );
    
};

export default MovieList;