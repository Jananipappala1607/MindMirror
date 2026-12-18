import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  Container,
  Typography,
  LinearProgress
} from "@mui/material";

function Result() {
  const location = useLocation();
  const answers: string[] = location.state?.answers || [];

  const traits = [
    "Analytical Thinking",
    "Creativity",
    "Social Awareness",
    "Decisiveness"
  ];

  const profiles: { [key: string]: string } = {
    "Analytical Thinking": "The Thoughtful Strategist",
    "Creativity": "The Creative Explorer",
    "Social Awareness": "The Caring Guardian",
    "Decisiveness": "The Bold Decision Maker"
  };

  const scores: { [key: string]: number } = {
    "Analytical Thinking": 0,
    "Creativity": 0,
    "Social Awareness": 0,
    "Decisiveness": 0
  };

  answers.forEach((trait) => {
    if (scores[trait] !== undefined) {
      scores[trait]++;
    }
  });

  const highestScore = Math.max(...Object.values(scores));

  const topTraits = traits.filter(
    (trait) => scores[trait] === highestScore
  );

  const personality = topTraits.length === 1
    ? profiles[topTraits[0]]
    : topTraits.map((trait) => profiles[trait]).join(" + ");

    useEffect(() => {
  const history = JSON.parse(localStorage.getItem("history") || "[]");

  const newResult = {
    id: Date.now(),
    personality: personality,
    scores: scores,
    date: new Date().toLocaleDateString()
  };

  history.push(newResult);

  localStorage.setItem("history", JSON.stringify(history));
}, []);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f3ff", py: 5 }}>
      <Container maxWidth="md">

        <Card sx={{ p: 4, borderRadius: 3, textAlign: "center" }}>

          <Typography variant="h4" fontWeight="bold" color="#673ab7">
            Your Personality Result
          </Typography>

          <Typography sx={{ mt: 3 }} color="text.secondary">
            Your personality profile is
          </Typography>

          <Typography variant="h4" fontWeight="bold" sx={{ mt: 2, color: "#673ab7" }}>
            {personality}
          </Typography>

          <Typography sx={{ mt: 2, mb: 4 }}>
            Based on your answers, here is your personality trait breakdown.
          </Typography>

          {traits.map((trait) => (
            <Box key={trait} sx={{ textAlign: "left", mb: 3 }}>

              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography fontWeight="bold">{trait}</Typography>
                <Typography>{scores[trait]} / 10</Typography>
              </Box>

              <LinearProgress
                variant="determinate"
                value={scores[trait] * 10}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  mt: 1
                }}
              />

            </Box>
          ))}

          <Button
            component={Link}
            to="/"
            variant="contained"
            sx={{ mt: 3, bgcolor: "#673ab7" }}
          >
            Back to Home
          </Button>

        </Card>

        <Typography color="text.secondary" textAlign="center" sx={{ mt: 3 }}>
          This assessment is for self-reflection and is not a psychological diagnosis.
        </Typography>

      </Container>
    </Box>
  );
}

export default Result;
