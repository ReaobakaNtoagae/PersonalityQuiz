import React from "react";
import { UserContext } from "./UserContext";
import { useContext } from "react";

export default function Results({ element, artwork, loading }) {
    const { name } = useContext(UserContext);

    if (loading) {
        return (
            <div className="results-container">
                <h2>Loading your artwork...</h2>
                <p>Please wait while we find the perfect {element} element artwork for you!</p>
            </div>
        );
    }

    return (
        <div className="results-container">
            <h1>Your Element Results</h1>
            <p className="result-message">
                <strong>{name}</strong>, your element is: <span className="element-name">{element}</span>
            </p>

            {artwork && artwork.image ? (
                <div className="artwork">
                    <h2>Recommended Artwork: {artwork.title}</h2>
                    <img
                        src={artwork.image}
                        alt={artwork.title}
                        className="artwork-image"
                    />
                    <div className="artwork-details">
                        <p><strong>Artist:</strong> {artwork.artist || "Unknown Artist"}</p>
                        <p><strong>Date:</strong> {artwork.date}</p>
                    </div>
                </div>
            ) : (
                <div className="no-artwork">
                    <p>No artwork found for the {element} element.</p>
                    <p>Try again or choose a different element!</p>
                </div>
            )}
        </div>
    );
}