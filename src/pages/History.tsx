
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  Container,
  Typography,
  LinearProgress
} from "@mui/material";
import { Link } from "react-router-dom";

function History() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const savedHistory = JSON.parse(
      localStorage.getItem("history") || "[]"
    );

    setHistory(savedHistory.reverse());
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f3ff", py: 5 }}>
      <Container maxWidth="md">

        <Typography variant="h4" fontWeight="bold" color="#673ab7" mb={4}>
          Assessment History
        </Typography>

        {history.length === 0 ? (
          <Card sx={{ p: 4, textAlign: "center" }}>
            <Typography variant="h6">
              No previous assessments found.
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Complete your first assessment to see your history here.
            </Typography>
          </Card>
        ) : (
          history.map((item) => (
            <Card key={item.id} sx={{ p: 3, mb: 3, borderRadius: 3 }}>

              <Typography variant="h6" fontWeight="bold" color="#673ab7">
                {item.personality}
              </Typography>

              <Typography color="text.secondary" sx={{ mb: 3 }}>
                Assessment Date: {item.date}
              </Typography>

              {Object.keys(item.scores).map((trait) => (
                <Box key={trait} sx={{ mb: 2 }}>
                  <Box sx={{
                    display: "flex",
                    justifyContent: "space-between"
                  }}>
                    <Typography>{trait}</Typography>
                    <Typography>{item.scores[trait]} / 10</Typography>
                  </Box>

                  <LinearProgress
                    variant="determinate"
                    value={item.scores[trait] * 10}
                  />
                </Box>
              ))}

            </Card>
          ))
        )}

        <Button
          component={Link}
          to="/"
          variant="contained"
          sx={{ mt: 2, bgcolor: "#673ab7" }}
        >
          Back to Home
        </Button>

      </Container>
    </Box>
  );
}

export default History;
