import { LinearGradient } from "expo-linear-gradient";
import LottieView from "lottie-react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const BAR_WIDTH = Math.min(260, SCREEN_WIDTH * 0.65);

// Matching your login page gradient colors
const PALETTE = {
  gradientStart: "#667EEA",
  gradientMiddle: "#764BA2",
  gradientEnd: "#F093FB",
  white: "#FFFFFF",
  textPrimary: "#FFFFFF",
  textSecondary: "rgba(255, 255, 255, 0.85)",
  textMuted: "rgba(255, 255, 255, 0.6)",
  glassBg: "rgba(255, 255, 255, 0.15)",
  glassBorder: "rgba(255, 255, 255, 0.25)",
  progressBg: "rgba(255, 255, 255, 0.25)",
  progressFill: "#FFFFFF",
  accentGlow: "rgba(255, 255, 255, 0.3)",
};

// Motivational quotes that cycle during loading
const QUOTES = [
  "Getting everything ready for you...",
  "Your pet's best companion awaits...",
  "Almost there, hang tight! 🐾",
  "Loading the pawfect experience...",
  "We're fetching your data...",
  "Just a moment more...",
];

interface LoadingScreenProps {
  onFinish?: () => void;
}

// Orbital ring component
const OrbitalRing = ({
  radius,
  rotation,
  dotCount = 3,
  dotSize = 4,
  color = "rgba(255, 255, 255, 0.1)",
  accentIndex = 0,
}: {
  radius: number;
  rotation: Animated.Value;
  dotCount?: number;
  dotSize?: number;
  color?: string;
  accentIndex?: number;
}) => {
  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <Animated.View
      style={[
        styles.orbitalRing,
        {
          width: radius * 2,
          height: radius * 2,
          borderRadius: radius,
          transform: [{ rotate: spin }],
        },
      ]}
    >
      {[...Array(dotCount)].map((_, i) => {
        const angle = (i / dotCount) * Math.PI * 2;
        const x = Math.cos(angle) * radius + radius - dotSize / 2;
        const y = Math.sin(angle) * radius + radius - dotSize / 2;
        const isAccent = i === accentIndex;

        return (
          <View
            key={i}
            style={[
              styles.orbitalDot,
              {
                width: isAccent ? dotSize * 1.8 : dotSize,
                height: isAccent ? dotSize * 1.8 : dotSize,
                borderRadius: dotSize,
                backgroundColor: isAccent ? PALETTE.white : color,
                left: x - (isAccent ? dotSize * 0.4 : 0),
                top: y - (isAccent ? dotSize * 0.4 : 0),
                shadowColor: isAccent ? PALETTE.white : "transparent",
                shadowOpacity: isAccent ? 0.8 : 0,
                shadowRadius: isAccent ? 10 : 0,
              },
            ]}
          />
        );
      })}
    </Animated.View>
  );
};

export default function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentQuote, setCurrentQuote] = useState(0);
  const animationRef = useRef<LottieView>(null);
  const finishedRef = useRef(false);

  // Animated values
  const fadeOut = useRef(new Animated.Value(1)).current;
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const ringRotation1 = useRef(new Animated.Value(0)).current;
  const ringRotation2 = useRef(new Animated.Value(0)).current;
  const ringRotation3 = useRef(new Animated.Value(0)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslateY = useRef(new Animated.Value(20)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const quoteOpacity = useRef(new Animated.Value(0)).current;
  const pawPulse = useRef(new Animated.Value(1)).current;
  const ambientFloat = useRef(new Animated.Value(0)).current;
  const glowPulse = useRef(new Animated.Value(0.3)).current;

  // Entrance sequence
  useEffect(() => {
    // Logo entrance
    Animated.sequence([
      Animated.delay(200),
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 40,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Title entrance
    Animated.sequence([
      Animated.delay(500),
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(titleTranslateY, {
          toValue: 0,
          duration: 600,
          easing: Easing.out(Easing.back(1.2)),
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Content fade in
    Animated.timing(contentOpacity, {
      toValue: 1,
      duration: 600,
      delay: 700,
      useNativeDriver: true,
    }).start();

    // Quote fade in
    Animated.timing(quoteOpacity, {
      toValue: 1,
      duration: 500,
      delay: 900,
      useNativeDriver: true,
    }).start();

    // Orbital rotations
    Animated.loop(
      Animated.timing(ringRotation1, {
        toValue: 1,
        duration: 10000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    Animated.loop(
      Animated.timing(ringRotation2, {
        toValue: 1,
        duration: 15000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    Animated.loop(
      Animated.timing(ringRotation3, {
        toValue: -1,
        duration: 20000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Paw pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(pawPulse, {
          toValue: 1.1,
          duration: 1200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pawPulse, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Ambient floating motion
    Animated.loop(
      Animated.sequence([
        Animated.timing(ambientFloat, {
          toValue: 1,
          duration: 2500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(ambientFloat, {
          toValue: 0,
          duration: 2500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Glow pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 0.6,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 0.3,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // Quote cycling
  useEffect(() => {
    const quoteInterval = setInterval(() => {
      // Fade out current quote
      Animated.timing(quoteOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setCurrentQuote((prev) => (prev + 1) % QUOTES.length);
        // Fade in new quote
        Animated.timing(quoteOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }).start();
      });
    }, 2500);

    return () => clearInterval(quoteInterval);
  }, []);

  // Progress simulation
  useEffect(() => {
    let animationFrame: number;
    let startTime: number | null = null;
    const duration = 4000;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const rawProgress = Math.min(elapsed / duration, 1);

      // Custom easing
      const easedProgress =
        rawProgress < 0.5
          ? 4 * rawProgress * rawProgress * rawProgress
          : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2;

      setProgress(Math.round(easedProgress * 100));

      if (rawProgress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  // Completion
  useEffect(() => {
    if (progress >= 100 && !finishedRef.current) {
      finishedRef.current = true;
      animationRef.current?.pause();

      Animated.sequence([
        Animated.delay(400),
        Animated.parallel([
          Animated.timing(fadeOut, {
            toValue: 0,
            duration: 500,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(logoScale, {
            toValue: 1.15,
            duration: 500,
            useNativeDriver: true,
          }),
        ]),
      ]).start(() => onFinish?.());
    }
  }, [progress, onFinish, fadeOut, logoScale]);

  const barFill = (progress / 100) * BAR_WIDTH;
  const dogX = Math.max(-15, barFill - 55);

  const floatTranslate = ambientFloat.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  return (
    <Animated.View style={[styles.root, { opacity: fadeOut }]}>
      {/* Gradient background matching login page */}
      <LinearGradient
        colors={[PALETTE.gradientStart, PALETTE.gradientMiddle, PALETTE.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.background}
      />

      {/* Decorative background circles */}
      <View style={styles.bgDecoration}>
        <Animated.View
          style={[styles.bgCircle, styles.bgCircle1, { opacity: glowPulse }]}
        />
        <Animated.View
          style={[styles.bgCircle, styles.bgCircle2, { opacity: glowPulse }]}
        />
        <View style={[styles.bgCircle, styles.bgCircle3]} />
      </View>

      {/* Main content */}
      <View style={styles.container}>
        {/* Logo section with orbitals */}
        <Animated.View
          style={[
            styles.logoSection,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }, { translateY: floatTranslate }],
            },
          ]}
        >
          {/* Orbital rings */}
          <View style={styles.orbitalsContainer}>
            <OrbitalRing
              radius={100}
              rotation={ringRotation1}
              dotCount={4}
              dotSize={5}
              accentIndex={0}
            />
            <OrbitalRing
              radius={75}
              rotation={ringRotation2}
              dotCount={3}
              dotSize={4}
              color="rgba(255, 255, 255, 0.08)"
              accentIndex={1}
            />
            <OrbitalRing
              radius={50}
              rotation={ringRotation3}
              dotCount={2}
              dotSize={3}
              color="rgba(255, 255, 255, 0.05)"
              accentIndex={0}
            />
          </View>

          {/* Center logo */}
          <View style={styles.logoCore}>
            <View style={styles.logoOuter}>
              <View style={styles.logoInner}>
                <Animated.Text
                  style={[styles.pawEmoji, { transform: [{ scale: pawPulse }] }]}
                >
                  🐾
                </Animated.Text>
              </View>
            </View>
            {/* Logo glow */}
            <Animated.View style={[styles.logoGlow, { opacity: glowPulse }]} />
          </View>
        </Animated.View>

        {/* Brand section */}
        <Animated.View
          style={[
            styles.brandSection,
            {
              opacity: titleOpacity,
              transform: [{ translateY: titleTranslateY }],
            },
          ]}
        >
          <Text style={styles.brandName}>PetLink</Text>

          {/* Divider with dot */}
          <View style={styles.brandDivider}>
            <View style={styles.dividerLine} />
            <View style={styles.dividerDot} />
            <View style={styles.dividerLine} />
          </View>

          {/* Tagline */}
          <Text style={styles.brandTagline}>The all-in-one platform for pet owners</Text>
        </Animated.View>

        {/* Progress section */}
        <Animated.View style={[styles.progressSection, { opacity: contentOpacity }]}>
          {/* Dog animation */}
          <View style={styles.dogTrack}>
            <LottieView
              ref={animationRef}
              source={require("../assets/animations/dogRunning.json")}
              autoPlay
              loop
              speed={1.2}
              style={[styles.dogAnimation, { left: dogX }]}
            />
          </View>

          {/* Progress bar */}
          <View style={styles.progressBarContainer}>
            <View style={styles.progressTrack}>
              <Animated.View style={[styles.progressFill, { width: barFill }]}>
                {/* Shimmer effect */}
                <View style={styles.shimmer} />
              </Animated.View>
              {/* Glowing indicator at the end */}
              {progress > 3 && (
                <View
                  style={[
                    styles.progressIndicator,
                    { left: Math.max(0, barFill - 5) },
                  ]}
                />
              )}
            </View>

            {/* Progress percentage */}
            <Text style={styles.progressPercent}>{progress}%</Text>
          </View>

          {/* Motivational quote */}
          <Animated.Text style={[styles.quoteText, { opacity: quoteOpacity }]}>
            {QUOTES[currentQuote]}
          </Animated.Text>
        </Animated.View>

        {/* Footer */}
        <Animated.View style={[styles.footer, { opacity: contentOpacity }]}>
          <Text style={styles.footerText}>Making pet parenting easier ❤️</Text>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  bgDecoration: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  bgCircle: {
    position: "absolute",
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  bgCircle1: {
    width: 350,
    height: 350,
    top: -80,
    right: -120,
  },
  bgCircle2: {
    width: 280,
    height: 280,
    bottom: 80,
    left: -100,
  },
  bgCircle3: {
    width: 180,
    height: 180,
    bottom: -40,
    right: 40,
    opacity: 0.08,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  logoSection: {
    alignItems: "center",
    justifyContent: "center",
    width: 220,
    height: 220,
    marginBottom: 28,
  },
  orbitalsContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  orbitalRing: {
    position: "absolute",
  },
  orbitalDot: {
    position: "absolute",
  },
  logoCore: {
    alignItems: "center",
    justifyContent: "center",
  },
  logoOuter: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: PALETTE.glassBg,
    borderWidth: 1.5,
    borderColor: PALETTE.glassBorder,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  logoInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  pawEmoji: {
    fontSize: 36,
  },
  logoGlow: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: PALETTE.accentGlow,
    zIndex: -1,
  },
  brandSection: {
    alignItems: "center",
    marginBottom: 50,
  },
  brandName: {
    fontSize: 44,
    fontWeight: "700",
    color: PALETTE.textPrimary,
    letterSpacing: 2,
    textShadowColor: "rgba(0, 0, 0, 0.15)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  brandDivider: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    marginBottom: 14,
  },
  dividerLine: {
    width: 40,
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.35)",
  },
  dividerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: PALETTE.white,
    marginHorizontal: 14,
    shadowColor: PALETTE.white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  brandTagline: {
    fontSize: 15,
    fontWeight: "500",
    color: PALETTE.textSecondary,
    letterSpacing: 0.5,
    textAlign: "center",
  },
  progressSection: {
    width: "100%",
    alignItems: "center",
  },
  dogTrack: {
    width: BAR_WIDTH + 50,
    height: 75,
    marginBottom: 6,
  },
  dogAnimation: {
    width: 110,
    height: 110,
    position: "absolute",
    top: -18,
  },
  progressBarContainer: {
    width: BAR_WIDTH,
    alignItems: "center",
  },
  progressTrack: {
    width: "100%",
    height: 6,
    backgroundColor: PALETTE.progressBg,
    borderRadius: 3,
    overflow: "visible",
  },
  progressFill: {
    height: "100%",
    backgroundColor: PALETTE.progressFill,
    borderRadius: 3,
    overflow: "hidden",
  },
  shimmer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
  },
  progressIndicator: {
    position: "absolute",
    top: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: PALETTE.white,
    shadowColor: PALETTE.white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  progressPercent: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: "700",
    color: PALETTE.textPrimary,
    fontVariant: ["tabular-nums"],
  },
  quoteText: {
    marginTop: 20,
    fontSize: 14,
    color: PALETTE.textSecondary,
    fontWeight: "500",
    fontStyle: "italic",
    textAlign: "center",
    letterSpacing: 0.3,
    minHeight: 20,
  },
  footer: {
    position: "absolute",
    bottom: 50,
  },
  footerText: {
    fontSize: 13,
    color: PALETTE.textMuted,
    letterSpacing: 0.5,
  },
});