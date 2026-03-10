import { Pressable, StyleSheet, Text, View, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { getQuestionCategory } from "../../Api/api";

const Question = () => {
  const { category } = useLocalSearchParams();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    const fetchQuestion = async () => {
      setLoading(true);
      const data = await getQuestionCategory(category);
      setQuestions(data);
      setCurrentIndex(0);
      setLoading(false);
    };
    fetchQuestion();
  }, [category]);


  if (quizFinished) {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>YAY! DONE! 🎉</Text>
          <View style={styles.scoreCircle}>
             <Text style={styles.scoreText}>✅ {correctCount}</Text>
             <Text style={styles.scoreText}>❌ {wrongCount}</Text>
          </View>
          <Text style={styles.statusText}>{wrongCount <= 7 ? "YOU ARE A PRO! 🏆" : "TRY AGAIN! 🎮"}</Text>
        </View>
      </View>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <View style={styles.mainContainer}>
      <View style={styles.centerWrapper}>
        
        {/* Level Badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Question {currentIndex + 1}</Text>
        </View>

        {/* Bubbly Question Box */}
        <View style={styles.questionBox}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
        </View>

        {/* Options List with Fixed Width for Uniformity */}
        <View style={styles.optionsWrapper}>
          {currentQuestion.options.map((opt, i) => {
            const isSelected = selectedOption === i;
            const btnColor = isSelected ? "#FF8E3C" : "white";

            return (
              <Pressable
                key={i}
                disabled={selectedOption !== null}
                onPress={() => {
                  setSelectedOption(i);
                  if (opt === currentQuestion.answer) setCorrectCount(c => c + 1);
                  else setWrongCount(w => w + 1);
                }}
                style={({ pressed }) => [
                  styles.optionBubble,
                  { backgroundColor: btnColor, transform: [{ scale: pressed ? 0.95 : 1 }] },
                  isSelected && styles.selectedBubble
                ]}
              >
                <Text 
                  style={[styles.optionLabel, isSelected && { color: 'white' }]}
                  numberOfLines={2} 
                  adjustsFontSizeToFit 
                >
                  {opt}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Next Button fixed at bottom */}
      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.giantBtn, { transform: [{ scale: pressed ? 0.95 : 1 }] }]}
          onPress={() => {
            if (currentIndex < questions.length - 1) {
              setCurrentIndex(currentIndex + 1);
              setSelectedOption(null);
            } else {
              setQuizFinished(true);
            }
          }}
        >
          <Text style={styles.giantBtnText}>NEXT! 🚀</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Question;

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: "#4083cb",
    flex: 1,
    paddingHorizontal: 20,
  },
  centerWrapper: {
    flex: 1,
    justifyContent: 'center', // Everything vertically centered
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#FFD93D',
    paddingHorizontal: 25,
    paddingVertical: 8,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#F1A503',
    marginBottom: -25, // Overlap effect
    zIndex: 10,
    elevation: 5,
  },
  badgeText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#F1A503',
  },
  questionBox: {
    backgroundColor: "white",
    width: "100%",
    borderRadius: 30,
    padding: 35,
    paddingTop: 45, // Space for the badge
    borderWidth: 5,
    borderColor: "#E0E0E0",
    borderBottomWidth: 10,
    alignItems: 'center',
    marginBottom: 40,
  },
  questionText: {
    fontSize: 24,
    fontWeight: "900",
    color: "#333",
    textAlign: "center",
  },
  optionsWrapper: {
    width: '100%',
    alignItems: 'center',
  },
  optionBubble: {
    width: "90%", // Fixed percentage width makes them all look even
    height: 70,    // Fixed height for symmetry
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 20,
    marginBottom: 15,
    borderWidth: 4,
    borderColor: "#E0E0E0",
    borderBottomWidth: 7,
    alignItems: "center",
  },
  selectedBubble: {
    borderColor: "#FF6B00",
    borderBottomWidth: 7,
  },
  optionLabel: {
    fontSize: 18,
    fontWeight: "900",
    color: "#4083cb",
    textAlign: 'center',
  },
  footer: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 80,
  },
  giantBtn: {
    backgroundColor: "#FFD93D",
    width: "100%",
    paddingVertical: 18, 
    borderRadius: 100,
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#F1A503",
    borderBottomWidth: 8,
  },
  giantBtnText: {
    fontSize: 24,
    fontWeight: "900",
    color: "white",
    textShadowColor: '#F1A503',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  // Result Screen
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultTitle: {
    fontSize: 35,
    fontWeight: '900',
    color: 'white',
    marginBottom: 20,
  },
  scoreCircle: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 30,
    flexDirection: 'row',
    gap: 20,
    borderBottomWidth: 10,
    borderBottomColor: '#E0E0E0',
  },
  scoreText: {
    fontSize: 25,
    fontWeight: '900',
    color: '#333'
  },
  statusText: {
    fontSize: 22,
    fontWeight: '900',
    marginTop: 30,
    color: '#FFD93D',
  },
  bubbleText: {
    fontSize: 24,
    fontWeight: '900',
    color: 'white',
    marginTop: 300,
    textAlign: 'center'
  }
});