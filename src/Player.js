// src/Player.js
import React from "react";
import { Card } from "react-bootstrap";

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  // Styles inline pour la carte
  const cardStyle = {
    width: "18rem",
    margin: "1rem",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
  };

  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={imageUrl} alt={name} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>Équipe: {team}</Card.Text>
        <Card.Text>Nationalité: {nationality}</Card.Text>
        <Card.Text>Numéro: {jerseyNumber}</Card.Text>
        <Card.Text>Âge: {age}</Card.Text>
      </Card.Body>
    </Card>
  );
};

// Props par défaut
Player.defaultProps = {
  name: "Joueur inconnu",
  team: "Équipe inconnue",
  nationality: "Nationalité inconnue",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/150"
};

export default Player;
