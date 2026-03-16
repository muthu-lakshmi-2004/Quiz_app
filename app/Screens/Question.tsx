import { Pressable, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { getQuestionCategory } from "../../Api/api";

const Question = () => {
  const { category } = useLocalSearchParams();
  const router = useRouter();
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

  if (loading) {
    return (
      <View style={styles.mainContainer}>
        <Text style={styles.bubbleText}>Loading Questions... </Text>
      </View>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <View style={styles.mainContainer}>
        <Text style={styles.bubbleText}>No questions found! </Text>
      </View>
    );
  }

  // ✅ Quiz Finished Screen — Score + Continue Button
  if (quizFinished) {
    const total = questions.length;
    const percentage = Math.round((correctCount / total) * 100);
    const isPro = percentage >= 70;

    return (
      <View style={styles.mainContainer}>
        <View style={styles.resultContainer}>

          <Text style={styles.resultTitle}>YOU ARE DONE! 🎉</Text>

          {/* Score Card */}
          <View style={styles.scoreCard}>
            <View style={styles.scoreRow}>
              <View style={[styles.scoreBox, { backgroundColor: '#4CAF50' }]}>
                <Text style={styles.scoreNumber}>{correctCount}</Text>
                <Text style={styles.scoreLabel}>✅ Correct</Text>
              </View>
              <View style={[styles.scoreBox, { backgroundColor: '#FF5252' }]}>
                <Text style={styles.scoreNumber}>{wrongCount}</Text>
                <Text style={styles.scoreLabel}>❌ Wrong</Text>
              </View>
            </View>

            {/* Percentage Bar */}
            <View style={styles.progressWrapper}>
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, { width: `${percentage}%` }]} />
              </View>
              <Text style={styles.percentageText}>{percentage}% Score</Text>
            </View>
          </View>

          <Text style={styles.statusText}>
            {isPro ? "YOU ARE A PRO! 🏆" : "TRY AGAIN! 🎮"}
          </Text>

          {/* ✅ Continue Button → Back to Categories */}
          <Pressable
            style={({ pressed }) => [
              styles.continueBtn,
              { transform: [{ scale: pressed ? 0.95 : 1 }] }
            ]}
            onPress={() => router.replace("/Screens/categories")}  // 👈 Change "/" to your categories route if different
          >
            <Text style={styles.continueBtnText}>CONTINUE </Text>
          </Pressable>

        </View>
      </View>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <View style={styles.mainContainer}>
      <View style={styles.centerWrapper}>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>Question {currentIndex + 1} / {questions.length}</Text>
        </View>

        <View style={styles.questionBox}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
        </View>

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

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.giantBtn,
            { transform: [{ scale: pressed ? 0.95 : 1 }] }
          ]}
          onPress={() => {
            if (currentIndex < questions.length - 1) {
              setCurrentIndex(currentIndex + 1);
              setSelectedOption(null);
            } else {
              setQuizFinished(true);
            }
          }}
        >
          <Text style={styles.giantBtnText}>NEXT! </Text>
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#FFD93D',
    paddingHorizontal: 25,
    paddingVertical: 8,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#F1A503',
    marginBottom: -25,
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
    paddingTop: 45,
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
    width: "90%",
    height: 70,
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

  // ✅ Result Screen Styles
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  resultTitle: {
    fontSize: 35,
    fontWeight: '900',
    color: 'white',
    marginBottom: 10,
  },
  scoreCard: {
    backgroundColor: 'white',
    borderRadius: 30,
    padding: 25,
    width: '100%',
    borderBottomWidth: 10,
    borderBottomColor: '#E0E0E0',
    gap: 20,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  scoreBox: {
    flex: 1,
    borderRadius: 20,
    paddingVertical: 20,
    alignItems: 'center',
    gap: 6,
  },
  scoreNumber: {
    fontSize: 40,
    fontWeight: '900',
    color: 'white',
  },
  scoreLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: 'white',
  },
  progressWrapper: {
    gap: 8,
  },
  progressBg: {
    backgroundColor: '#E0E0E0',
    borderRadius: 50,
    height: 18,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: '#FFD93D',
    height: '100%',
    borderRadius: 50,
  },
  percentageText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#333',
    textAlign: 'center',
  },
  statusText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFD93D',
  },

  // ✅ Continue Button
  continueBtn: {
    backgroundColor: 'white',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 100,
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#E0E0E0',
    borderBottomWidth: 8,
    marginTop: 10,
  },
  continueBtnText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#4083cb',
  },
  bubbleText: {
    fontSize: 24,
    fontWeight: '900',
    color: 'white',
    marginTop: 300,
    textAlign: 'center'
  }
});