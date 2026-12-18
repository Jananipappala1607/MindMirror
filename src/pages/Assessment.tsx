import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Box,
  Button,
  Card,
  Container,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  LinearProgress
} from "@mui/material";

const questions = [
  {
    question: "When you face a difficult problem, what do you do first?",
    options: [
      ["Analyze the facts carefully", "Analytical Thinking"],
      ["Think of creative solutions", "Creativity"],
      ["Ask others for opinions", "Social Awareness"],
      ["Take action immediately", "Decisiveness"]
    ]
  },
  {
    question: "How do you prefer to spend your free time?",
    options: [
      ["Solving puzzles or learning", "Analytical Thinking"],
      ["Drawing or creating something", "Creativity"],
      ["Spending time with friends", "Social Awareness"],
      ["Trying new activities", "Decisiveness"]
    ]
  },
  {
    question: "What role do you prefer in a team?",
    options: [
      ["Planning and analyzing", "Analytical Thinking"],
      ["Suggesting new ideas", "Creativity"],
      ["Supporting everyone", "Social Awareness"],
      ["Leading the team", "Decisiveness"]
    ]
  },
  {
    question: "How do you handle unexpected changes?",
    options: [
      ["Evaluate the situation", "Analytical Thinking"],
      ["Find an alternative approach", "Creativity"],
      ["Consider others' feelings", "Social Awareness"],
      ["Adapt quickly", "Decisiveness"]
    ]
  },
  {
    question: "What motivates you the most?",
    options: [
      ["Finding accurate answers", "Analytical Thinking"],
      ["Creating something unique", "Creativity"],
      ["Helping people", "Social Awareness"],
      ["Achieving goals", "Decisiveness"]
    ]
  },
  {
    question: "When making an important decision, what matters most?",
    options: [
      ["Facts and evidence", "Analytical Thinking"],
      ["New possibilities", "Creativity"],
      ["People's feelings", "Social Awareness"],
      ["Taking action", "Decisiveness"]
    ]
  },
  {
    question: "What would you do if a friend had a problem?",
    options: [
      ["Help analyze the problem", "Analytical Thinking"],
      ["Suggest a new solution", "Creativity"],
      ["Listen and comfort them", "Social Awareness"],
      ["Help them take action", "Decisiveness"]
    ]
  },
  {
    question: "Which activity sounds most interesting?",
    options: [
      ["Researching a topic", "Analytical Thinking"],
      ["Designing something", "Creativity"],
      ["Organizing a community event", "Social Awareness"],
      ["Managing a project", "Decisiveness"]
    ]
  },
  {
    question: "When you make a mistake, what do you do?",
    options: [
      ["Analyze what went wrong", "Analytical Thinking"],
      ["Find a different solution", "Creativity"],
      ["Discuss it with someone", "Social Awareness"],
      ["Correct it and move on", "Decisiveness"]
    ]
  },
  {
    question: "Which statement describes you best?",
    options: [
      ["I think before I act", "Analytical Thinking"],
      ["I enjoy thinking differently", "Creativity"],
      ["I care about people", "Social Awareness"],
      ["I am confident in decisions", "Decisiveness"]
    ]
  }
];

function Assessment() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const navigate = useNavigate();

  const handleNext = () => {
  if (current < questions.length - 1) {
    setCurrent(current + 1);
  } else {
    navigate("/result", { state: { answers } });
  }
};

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f3ff", py: 5 }}>
      <Container maxWidth="md">

        <Typography variant="h4" fontWeight="bold" color="#673ab7" mb={3}>
          MindMirror Assessment
        </Typography>

        <Typography mb={1}>
          Question {current + 1} of {questions.length}
        </Typography>

        <LinearProgress
          variant="determinate"
          value={((current + 1) / questions.length) * 100}
          sx={{ mb: 4, height: 8, borderRadius: 5 }}
        />

        <Card sx={{ p: 4, borderRadius: 3 }}>

          <Typography variant="h6" mb={3}>
            {questions[current].question}
          </Typography>

          <RadioGroup
            value={answers[current] || ""}
            onChange={(e) => {
              const updatedAnswers = [...answers];
              updatedAnswers[current] = e.target.value;
              setAnswers(updatedAnswers);
            }}
          >
            {questions[current].options.map((option) => (
              <FormControlLabel
                key={option[1]}
                value={option[1]}
                control={<Radio />}
                label={option[0]}
              />
            ))}
          </RadioGroup>

          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>

            <Button
              disabled={current === 0}
              onClick={() => setCurrent(current - 1)}
            >
              Previous
            </Button>

            <Button
              variant="contained"
              disabled={!answers[current]}
              onClick={handleNext}
            >
              {current === questions.length - 1 ? "Finish" : "Next"}
            </Button>

          </Box>

        </Card>
      </Container>
    </Box>
  );
}

export default Assessment;
