import Card from "react-bootstrap/Card";
import ReactStars from "react-stars";

const Player = ({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image,
  rate,
}) => {
  return (
    <Card
      style={{
        width: "18rem",
        margin: "15px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <Card.Img
        variant="top"
        src={image}
        style={{ height: "250px", objectFit: "cover" }}
      />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey #:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
          <ReactStars count={5} value={rate} size={24} color2={"#ffd700"} />
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

/* ✅ Default Props */
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/300",
};

export default Player;
