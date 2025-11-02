import React from "react";
import Card from "react-bootstrap/Card";

// The Player component
function Player({ name, team, nationality, jerseyNumber, age, image }) {
  // Inline styling example
  const cardStyle = {
    width: "250px",
    margin: "15px",
    textAlign: "center"
  };

  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={image} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>Team: {team}</Card.Text>
        <Card.Text>Nationality: {nationality}</Card.Text>
        <Card.Text>Jersey Number: {jerseyNumber}</Card.Text>
        <Card.Text>Age: {age}</Card.Text>
      </Card.Body>
    </Card>
  );
}
// Default props in case some data is missing
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown Country",
  jerseyNumber: 0,
  age: "N/A",
  image: "https://via.placeholder.com/150"
};

export default Player;
