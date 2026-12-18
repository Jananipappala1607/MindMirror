
import { Box, Button, Card, Container, Typography } from "@mui/material";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f3ff", py: 5 }}>

      <Container maxWidth="md">

        {/* Navbar */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 8
          }}
        >
          <Typography variant="h5" fontWeight="bold" color="#673ab7">
            MindMirror
          </Typography>

          <Button
            component={Link}
            to="/history"
            variant="outlined"
            color="secondary"
          >
            History
          </Button>
        </Box>

        {/* Main Content */}
        <Card sx={{ p: 5, textAlign: "center", borderRadius: 4 }}>

          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Discover Your Personality
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Understand your thinking style, creativity, social awareness
            and decision-making skills through a simple personality assessment.
          </Typography>

          <Typography variant="h6" color="#673ab7" sx={{ mb: 3 }}>
            10 Questions | 4 Personality Traits
          </Typography>

          <Button
            component={Link}
            to="/assessment"
            variant="contained"
            size="large"
            sx={{
              bgcolor: "#673ab7",
              px: 5,
              py: 1.5,
              "&:hover": { bgcolor: "#512da8" }
            }}
          >
            Start Assessment
          </Button>

        </Card>

        {/* Personality Traits */}
        <Typography variant="h5" fontWeight="bold" sx={{ mt: 5, mb: 3 }}>
          Explore Your Traits
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2
          }}
        >

          {[
            "Analytical Thinking",
            "Creativity",
            "Social Awareness",
            "Decisiveness"
          ].map((trait) => (
            <Card key={trait} sx={{ p: 3, borderRadius: 3 }}>
              <Typography fontWeight="bold" color="#673ab7">
                {trait}
              </Typography>
            </Card>
          ))}

        </Box>

      </Container>
    </Box>
  );
}

export default Home;
