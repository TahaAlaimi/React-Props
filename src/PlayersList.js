import React from "react";
import Player from "./Player";
import players from "./players";
import { Container, Row, Col } from "react-bootstrap";

function PlayersList() {
  return (
    <Container>
      <Row>
        {players.map((player, index) => (
          <Col key={index}>
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;
