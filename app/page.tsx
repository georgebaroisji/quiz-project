"use client";

import { useState } from "react";

type Personality =
  | "Bold Adventurer"
  | "Cozy Classic"
  | "Sweet Enthusiast"
  | "Zen Minimalist"
  | "Night Owl"
  | "Health Nut";

interface Answer {
  text: string;
  icon: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const personalityResults: Record<
  Personality,
  { coffee: string; tagline: string; emoji: string; color: string }
> = {
  "Bold Adventurer": {
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    emoji: "\u{1F525}",
    color: "#FF4444",
  },
  "Cozy Classic": {
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    emoji: "\u{1F9E3}",
    color: "#FFB347",
  },
  "Sweet Enthusiast": {
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    emoji: "\u{1F36D}",
    color: "#FF69B4",
  },
  "Zen Minimalist": {
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    emoji: "\u{1F9D8}",
    color: "#88CCE8",
  },
  "Night Owl": {
    coffee: "Red Eye (coffee + espresso shot)",
    tagline: "Sleep is optional",
    emoji: "\u{1F31A}",
    color: "#6A5ACD",
  },
  "Health Nut": {
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    emoji: "\u{1F331}",
    color: "#4CAF50",
  },
};

const questions: Question[] = [
  {
    question:
      "You find a mysterious door in your house you\u2019ve never noticed. What do you do?",
    answers: [
      { text: "Kick it open immediately", icon: "\u{1F4A5}", personality: "Bold Adventurer" },
      { text: "Grab a blanket and sit by it for a while", icon: "\u{1F9F6}", personality: "Cozy Classic" },
      { text: "Hope there's snacks on the other side", icon: "\u{1F36A}", personality: "Sweet Enthusiast" },
      { text: "Meditate on its meaning", icon: "\u{1F54A}\uFE0F", personality: "Zen Minimalist" },
      { text: "Wait until midnight to open it", icon: "\u{1F319}", personality: "Night Owl" },
      { text: "Check if there's fresh air coming through", icon: "\u{1F343}", personality: "Health Nut" },
    ],
  },
  {
    question: "You\u2019re a color. Which one?",
    answers: [
      { text: "Fiery red", icon: "\u{1F534}", personality: "Bold Adventurer" },
      { text: "Warm golden yellow", icon: "\u{1F7E1}", personality: "Cozy Classic" },
      { text: "Cotton candy pink", icon: "\u{1F7E3}", personality: "Sweet Enthusiast" },
      { text: "Pure white", icon: "\u26AA", personality: "Zen Minimalist" },
      { text: "Deep midnight blue", icon: "\u{1F535}", personality: "Night Owl" },
      { text: "Fresh green", icon: "\u{1F7E2}", personality: "Health Nut" },
    ],
  },
  {
    question: "A wizard gives you one power. You pick:",
    answers: [
      { text: "Teleportation - go anywhere instantly", icon: "\u26A1", personality: "Bold Adventurer" },
      { text: "Time manipulation - relive your favorite moments", icon: "\u23F3", personality: "Cozy Classic" },
      { text: "Turn anything into chocolate", icon: "\u{1F36B}", personality: "Sweet Enthusiast" },
      { text: "Perfect inner peace, always", icon: "\u2728", personality: "Zen Minimalist" },
      { text: "Never need sleep", icon: "\u{1F30C}", personality: "Night Owl" },
      { text: "Immortal health", icon: "\u{1F4AA}", personality: "Health Nut" },
    ],
  },
  {
    question: "You\u2019re stranded on a desert island. Your one luxury item?",
    answers: [
      { text: "A flare gun - you're getting off this island", icon: "\u{1F386}", personality: "Bold Adventurer" },
      { text: "A hammock and a good book", icon: "\u{1F4D6}", personality: "Cozy Classic" },
      { text: "An endless jar of honey", icon: "\u{1F36F}", personality: "Sweet Enthusiast" },
      { text: "A journal and pen", icon: "\u{1F4DD}", personality: "Zen Minimalist" },
      { text: "A telescope for stargazing", icon: "\u{1F52D}", personality: "Night Owl" },
      { text: "A surfboard", icon: "\u{1F3C4}", personality: "Health Nut" },
    ],
  },
  {
    question: "Pick a hypothetical pet:",
    answers: [
      { text: "A wolf", icon: "\u{1F43A}", personality: "Bold Adventurer" },
      { text: "A golden retriever", icon: "\u{1F415}", personality: "Cozy Classic" },
      { text: "A bunny", icon: "\u{1F430}", personality: "Sweet Enthusiast" },
      { text: "A koi fish", icon: "\u{1F41F}", personality: "Zen Minimalist" },
      { text: "An owl", icon: "\u{1F989}", personality: "Night Owl" },
      { text: "A dolphin", icon: "\u{1F42C}", personality: "Health Nut" },
    ],
  },
  {
    question: "Your ideal room smells like:",
    answers: [
      { text: "Campfire smoke", icon: "\u{1F525}", personality: "Bold Adventurer" },
      { text: "Fresh baked cookies", icon: "\u{1F36A}", personality: "Cozy Classic" },
      { text: "Vanilla and caramel", icon: "\u{1F9C1}", personality: "Sweet Enthusiast" },
      { text: "Nothing - just clean air", icon: "\u{1F4A8}", personality: "Zen Minimalist" },
      { text: "Rain at 2am", icon: "\u{1F327}\uFE0F", personality: "Night Owl" },
      { text: "Eucalyptus and mint", icon: "\u{1FAB4}", personality: "Health Nut" },
    ],
  },
  {
    question: "Pick an object that speaks to your soul:",
    answers: [
      { text: "A compass", icon: "\u{1F9ED}", personality: "Bold Adventurer" },
      { text: "A worn-in flannel shirt", icon: "\u{1F455}", personality: "Cozy Classic" },
      { text: "A snow globe", icon: "\u{1F3D4}\uFE0F", personality: "Sweet Enthusiast" },
      { text: "A smooth river stone", icon: "\u{1FAA8}", personality: "Zen Minimalist" },
      { text: "A vintage record player", icon: "\u{1F3B6}", personality: "Night Owl" },
      { text: "A pair of running shoes", icon: "\u{1F45F}", personality: "Health Nut" },
    ],
  },
];

export default function Home() {
  const [screen, setScreen] = useState<"start" | "quiz" | "result">("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [result, setResult] = useState<Personality | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  const handleAnswer = (personality: Personality, index: number) => {
    setSelectedAnswer(index);

    setTimeout(() => {
      const newAnswers = [...answers, personality];
      setAnswers(newAnswers);
      setSelectedAnswer(null);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        // Calculate result
        const counts: Record<string, number> = {};
        newAnswers.forEach((p) => {
          counts[p] = (counts[p] || 0) + 1;
        });

        let maxCount = 0;
        let winner: Personality = "Bold Adventurer";
        for (const [personality, count] of Object.entries(counts)) {
          if (count > maxCount) {
            maxCount = count;
            winner = personality as Personality;
          }
        }

        setResult(winner);
        setScreen("result");
      }
    }, 300);
  };

  const handleRetake = () => {
    setScreen("start");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
    setSelectedAnswer(null);
  };

  // START SCREEN
  if (screen === "start") {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
        }}
      >
        <div
          className="animate-fade-in-up"
          style={{
            background: "white",
            borderRadius: "30px",
            padding: "60px 40px",
            maxWidth: "550px",
            width: "100%",
            boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "60px", marginBottom: "20px" }}>{"\u2615"}</div>
          <h1
            style={{
              fontFamily: "'Fredoka One', cursive",
              fontSize: "32px",
              color: "#333",
              marginBottom: "12px",
              lineHeight: 1.3,
            }}
          >
            What&apos;s Your Coffee Personality?
          </h1>
          <p
            style={{
              color: "#888",
              fontSize: "16px",
              marginBottom: "40px",
              lineHeight: 1.6,
            }}
          >
            Answer 7 quirky questions to discover your coffee personality and
            get your perfect drink recommendation!
          </p>
          <button
            onClick={handleStart}
            style={{
              background: "linear-gradient(135deg, #FF6B6B, #FFE66D)",
              border: "none",
              borderRadius: "50px",
              padding: "16px 48px",
              fontSize: "18px",
              fontWeight: 800,
              fontFamily: "'Nunito', sans-serif",
              color: "#333",
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: "0 4px 15px rgba(255,107,107,0.3)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow =
                "0 8px 25px rgba(255,107,107,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 4px 15px rgba(255,107,107,0.3)";
            }}
          >
            Start Quiz {"\u2192"}
          </button>
        </div>
      </div>
    );
  }

  // QUIZ SCREEN
  if (screen === "quiz") {
    const q = questions[currentQuestion];
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
        }}
      >
        <div
          key={currentQuestion}
          className="animate-fade-in-up"
          style={{
            background: "white",
            borderRadius: "30px",
            padding: "50px 40px",
            maxWidth: "550px",
            width: "100%",
            boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-block",
              background: "#FFE66D",
              color: "#333",
              padding: "6px 16px",
              borderRadius: "20px",
              fontSize: "13px",
              fontWeight: 700,
              textTransform: "uppercase" as const,
              letterSpacing: "1px",
              marginBottom: "25px",
            }}
          >
            Question {currentQuestion + 1} of {questions.length}
          </div>

          <h2
            style={{
              fontFamily: "'Fredoka One', cursive",
              fontSize: "22px",
              color: "#333",
              marginBottom: "30px",
              lineHeight: 1.4,
            }}
          >
            {q.question}
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {q.answers.map((answer, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(answer.personality, i)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  width: "100%",
                  padding: "14px 20px",
                  border:
                    selectedAnswer === i
                      ? "3px solid #4ECDC4"
                      : "3px solid #E8E8E8",
                  borderRadius: "16px",
                  background: selectedAnswer === i ? "#F0FFFE" : "white",
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#555",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  textAlign: "left" as const,
                }}
                onMouseEnter={(e) => {
                  if (selectedAnswer !== i) {
                    e.currentTarget.style.borderColor = "#4ECDC4";
                    e.currentTarget.style.background = "#F0FFFE";
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 15px rgba(78,205,196,0.2)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedAnswer !== i) {
                    e.currentTarget.style.borderColor = "#E8E8E8";
                    e.currentTarget.style.background = "white";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }
                }}
              >
                <span style={{ fontSize: "22px" }}>{answer.icon}</span>
                <span>{answer.text}</span>
              </button>
            ))}
          </div>

          {/* Progress dots */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              justifyContent: "center",
              marginTop: "30px",
            }}
          >
            {questions.map((_, i) => (
              <div
                key={i}
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background:
                    i < currentQuestion
                      ? "#4ECDC4"
                      : i === currentQuestion
                        ? "#FF6B6B"
                        : "#E8E8E8",
                  transition: "background 0.3s ease",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // RESULT SCREEN
  if (screen === "result" && result) {
    const r = personalityResults[result];
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
        }}
      >
        <div
          className="animate-pop-in"
          style={{
            background: "white",
            borderRadius: "30px",
            padding: "60px 40px",
            maxWidth: "550px",
            width: "100%",
            boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "70px", marginBottom: "20px" }}>
            {r.emoji}
          </div>

          <div
            style={{
              display: "inline-block",
              background: r.color,
              color: "white",
              padding: "8px 20px",
              borderRadius: "20px",
              fontSize: "13px",
              fontWeight: 700,
              textTransform: "uppercase" as const,
              letterSpacing: "1px",
              marginBottom: "20px",
            }}
          >
            Your Result
          </div>

          <h1
            style={{
              fontFamily: "'Fredoka One', cursive",
              fontSize: "32px",
              color: "#333",
              marginBottom: "8px",
            }}
          >
            You&apos;re a {result}!
          </h1>

          <p
            style={{
              color: "#888",
              fontSize: "18px",
              fontStyle: "italic",
              marginBottom: "30px",
            }}
          >
            &ldquo;{r.tagline}&rdquo;
          </p>

          <div
            style={{
              background: `${r.color}15`,
              border: `2px solid ${r.color}30`,
              borderRadius: "20px",
              padding: "25px",
              marginBottom: "35px",
            }}
          >
            <p
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#999",
                textTransform: "uppercase" as const,
                letterSpacing: "1px",
                marginBottom: "8px",
              }}
            >
              Your Perfect Coffee
            </p>
            <p
              style={{
                fontFamily: "'Fredoka One', cursive",
                fontSize: "24px",
                color: r.color,
              }}
            >
              {"\u2615"} {r.coffee}
            </p>
          </div>

          <button
            onClick={handleRetake}
            style={{
              background: "linear-gradient(135deg, #4ECDC4, #45B7D1)",
              border: "none",
              borderRadius: "50px",
              padding: "14px 40px",
              fontSize: "16px",
              fontWeight: 800,
              fontFamily: "'Nunito', sans-serif",
              color: "white",
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: "0 4px 15px rgba(78,205,196,0.3)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow =
                "0 8px 25px rgba(78,205,196,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 4px 15px rgba(78,205,196,0.3)";
            }}
          >
            Retake Quiz {"\u{1F504}"}
          </button>
        </div>
      </div>
    );
  }

  return null;
}
