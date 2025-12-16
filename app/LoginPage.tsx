import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppleLogo, GoogleLogo } from "../components/icons";

type AuthMode = "landing" | "login" | "register";

const { width, height } = Dimensions.get("window");

// ============================================================
// BRAND COLORS - Refined palette
// ============================================================
const COLORS = {
  // Primary gradient colors
  gradientStart: "#667EEA",
  gradientMiddle: "#764BA2",
  gradientEnd: "#F093FB",
  
  // Purple shades
  purple: "#8B5CF6",
  purpleDark: "#7C3AED",
  lavender: "#C4B5FD",
  lightLavender: "#EDE9FE",
  
  // Neutrals
  white: "#FFFFFF",
  background: "#FAFBFC",
  foreground: "#1A1D26",
  muted: "#64748B",
  mutedLight: "#94A3B8",
  border: "#E2E8F0",
  secondary: "#F1F5F9",
  
  // Accents
  error: "#EF4444",
  success: "#10B981",
  
  // Glass effect
  glassBg: "rgba(255, 255, 255, 0.85)",
  glassLight: "rgba(255, 255, 255, 0.95)",
  shadowColor: "#7C3AED",
};

// ============================================================
// GRADIENT BUTTON COMPONENT
// ============================================================
interface GradientButtonProps {
  onPress: () => void;
  title: string;
  style?: object;
}

const GradientButton: React.FC<GradientButtonProps> = ({ onPress, title, style }) => (
  <Pressable 
    onPress={onPress} 
    style={({ pressed }) => [
      styles.gradientButtonWrapper,
      { transform: [{ scale: pressed ? 0.98 : 1 }] },
      style
    ]}
  >
    <LinearGradient
      colors={[COLORS.gradientStart, COLORS.purpleDark, COLORS.purple]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradientButton}
    >
      <Text style={styles.gradientButtonText}>{title}</Text>
    </LinearGradient>
  </Pressable>
);

// ============================================================
// GLASS BUTTON COMPONENT (for social login)
// ============================================================
interface GlassButtonProps {
  onPress: () => void;
  icon: React.ReactNode;
  title: string;
  variant: "dark" | "light";
}

const GlassButton: React.FC<GlassButtonProps> = ({ onPress, icon, title, variant }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.glassButton,
      variant === "dark" ? styles.glassButtonDark : styles.glassButtonLight,
      { transform: [{ scale: pressed ? 0.98 : 1 }], opacity: pressed ? 0.9 : 1 },
    ]}
  >
    <View style={styles.glassButtonContent}>
      {icon}
      <Text
        style={[
          styles.glassButtonText,
          { color: variant === "dark" ? COLORS.white : COLORS.foreground },
        ]}
      >
        {title}
      </Text>
    </View>
  </Pressable>
);

// ============================================================
// INPUT FIELD COMPONENT
// ============================================================
interface InputFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "sentences",
}) => (
  <View style={styles.inputContainer}>
    <Text style={styles.inputLabel}>{label}</Text>
    <View style={styles.inputWrapper}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.mutedLight}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
      />
    </View>
  </View>
);

// ============================================================
// MAIN LOGIN PAGE COMPONENT
// ============================================================
const LoginPage: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>("landing");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  const switchMode = (newMode: AuthMode) => {
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setMode(newMode);
  };

const handleSubmit = () => {
  router.replace("/(onboarding)/ProfileSetup");
};

  const handleAppleAuth = () => {
    console.log("Apple auth");
  };

  const handleGoogleAuth = () => {
    console.log("Google auth");
  };

  // ============================================================
  // AUTH SCREENS (LOGIN / REGISTER)
  // ============================================================
  if (mode !== "landing") {
    const isLogin = mode === "login";

    return (
      <View style={styles.container}>
        {/* Background Gradient */}
        <LinearGradient
          colors={[COLORS.gradientStart, COLORS.gradientMiddle, COLORS.gradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.backgroundGradient}
        />
        
        {/* Decorative circles */}
        <View style={[styles.decorCircle, styles.decorCircle1]} />
        <View style={[styles.decorCircle, styles.decorCircle2]} />
        
        <SafeAreaView style={styles.flex1}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.flex1}
          >
            <ScrollView
              contentContainerStyle={styles.authScrollContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {/* HEADER */}
              <View style={styles.authHeaderArea}>
                <Pressable
                  onPress={() => switchMode("landing")}
                  style={({ pressed }) => [styles.backButton, { opacity: pressed ? 0.7 : 1 }]}
                >
                  <Text style={styles.backButtonText}>← Back</Text>
                </Pressable>

                <Text style={styles.authTitle}>
                  {isLogin ? "Welcome\nBack 👋" : "Create\nAccount ✨"}
                </Text>
                <Text style={styles.authSubtitle}>
                  {isLogin ? "Sign in to continue your journey" : "Join thousands of happy pet parents"}
                </Text>
              </View>

              {/* GLASS CARD FORM */}
              <View style={styles.glassCard}>
                <InputField
                  label="Email address"
                  placeholder="hello@example.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <InputField
                  label="Password"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />

                {mode === "register" && (
                  <InputField
                    label="Confirm password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                  />
                )}

                {isLogin && (
                  <Pressable style={styles.forgotPassword}>
                    <Text style={styles.forgotPasswordText}>Forgot password?</Text>
                  </Pressable>
                )}

                <GradientButton
                  onPress={handleSubmit}
                  title={isLogin ? "Sign In" : "Create Account"}
                  style={styles.submitButton}
                />

                {/* DIVIDER */}
                <View style={styles.divider}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>or continue with</Text>
                  <View style={styles.dividerLine} />
                </View>

                {/* SOCIAL BUTTONS */}
                <View style={styles.socialButtonsRow}>
                  <Pressable
                    onPress={handleAppleAuth}
                    style={({ pressed }) => [
                      styles.socialButtonSmall, 
                      styles.socialButtonSmallDark,
                      { transform: [{ scale: pressed ? 0.95 : 1 }] }
                    ]}
                  >
                    <AppleLogo />
                  </Pressable>
                  <Pressable
                    onPress={handleGoogleAuth}
                    style={({ pressed }) => [
                      styles.socialButtonSmall, 
                      styles.socialButtonSmallLight,
                      { transform: [{ scale: pressed ? 0.95 : 1 }] }
                    ]}
                  >
                    <GoogleLogo />
                  </Pressable>
                </View>

                {/* SWITCH MODE */}
                <Text style={styles.switchText}>
                  {isLogin ? "Don't have an account? " : "Already have an account? "}
                  <Text
                    style={styles.switchLink}
                    onPress={() => switchMode(isLogin ? "register" : "login")}
                  >
                    {isLogin ? "Register" : "Sign in"}
                  </Text>
                </Text>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    );
  }

  // ============================================================
  // LANDING SCREEN
  // ============================================================
  return (
    <View style={styles.container}>
      {/* Beautiful gradient background */}
      <LinearGradient
        colors={[COLORS.gradientStart, COLORS.gradientMiddle, COLORS.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.backgroundGradient}
      />
      
      {/* Decorative floating circles */}
      <View style={[styles.decorCircle, styles.decorCircle1]} />
      <View style={[styles.decorCircle, styles.decorCircle2]} />
      <View style={[styles.decorCircle, styles.decorCircle3]} />
      
      <SafeAreaView style={styles.flex1}>
        <View style={styles.landingContainer}>
          
          {/* HERO SECTION */}
          <View style={styles.heroSection}>
            {/* LOGO */}
            <View style={styles.logoContainer}>
              <View style={styles.logoIconWrapper}>
                <Text style={styles.logoIcon}>🐾</Text>
              </View>
              <Text style={styles.logoText}>PetLink</Text>
            </View>

            {/* HERO IMAGE with glow effect */}
            <View style={styles.heroImageContainer}>
              <View style={styles.heroGlow} />
              <View style={styles.heroImageWrapper}>
                <Image
                  source={require("../assets/images/petshero.png")}
                  style={styles.heroImage}
                  resizeMode="contain"
                />
              </View>
            </View>

            {/* SLIDE DOTS */}
            <View style={styles.dotsContainer}>
              {[0, 1, 2, 3].map((i) => (
                <View
                  key={i}
                  style={[
                    styles.dot,
                    i === 0 ? styles.dotActive : styles.dotInactive,
                  ]}
                />
              ))}
            </View>

            {/* TAGLINE */}
            <Text style={styles.tagline}>Book pet care services{"\n"}near you</Text>
            <Text style={styles.taglineSubtext}>
              Trusted sitters, walkers & groomers in your area
            </Text>
          </View>

          {/* AUTH BUTTONS SECTION - Glass Card */}
          <View style={styles.authCardContainer}>
            <View style={styles.authCard}>
              <GlassButton
                onPress={handleAppleAuth}
                icon={<AppleLogo />}
                title="Continue with Apple"
                variant="dark"
              />

              <View style={styles.buttonSpacing} />

              <GlassButton
                onPress={handleGoogleAuth}
                icon={<GoogleLogo />}
                title="Continue with Google"
                variant="light"
              />

              <View style={styles.buttonSpacingLarge} />

              <GradientButton
                onPress={() => switchMode("login")}
                title="Login with Email"
              />

              <Text style={styles.registerText}>
                Don't have an account?{" "}
                <Text style={styles.registerLink} onPress={() => switchMode("register")}>
                  Register
                </Text>
              </Text>

              <Pressable 
                onPress={() => router.push("/HomePage")}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              >
                <Text style={styles.guestText}>Browse as a guest</Text>
              </Pressable>
            </View>

            <Text style={styles.termsText}>
              By continuing, you agree to our{" "}
              <Text style={styles.termsLink}>Privacy Policy</Text> and{" "}
              <Text style={styles.termsLink}>Terms of Use</Text>
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

// ============================================================
// STYLES
// ============================================================
const styles = StyleSheet.create({
  flex1: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.gradientStart,
  },
  
  // ========================
  // BACKGROUND STYLES
  // ========================
  backgroundGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  decorCircle: {
    position: "absolute",
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  decorCircle1: {
    width: width * 0.8,
    height: width * 0.8,
    top: -width * 0.3,
    right: -width * 0.3,
  },
  decorCircle2: {
    width: width * 0.6,
    height: width * 0.6,
    bottom: height * 0.1,
    left: -width * 0.3,
  },
  decorCircle3: {
    width: width * 0.4,
    height: width * 0.4,
    top: height * 0.4,
    right: -width * 0.15,
  },

  // ========================
  // LANDING SCREEN STYLES
  // ========================
  landingContainer: {
    flex: 1,
    justifyContent: "space-between",
    paddingTop: 10,
  },
  heroSection: {
    alignItems: "center",
    paddingTop: 10,
    paddingHorizontal: 24,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  logoIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  logoIcon: {
    fontSize: 26,
  },
  logoText: {
    fontSize: 32,
    fontWeight: "800",
    color: COLORS.white,
    letterSpacing: -0.5,
  },
  heroImageContainer: {
    width: width * 0.75,
    height: width * 0.65,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  heroGlow: {
    position: "absolute",
    width: width * 0.55,
    height: width * 0.55,
    borderRadius: width * 0.275,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    shadowColor: COLORS.white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 60,
  },
  heroImageWrapper: {
    width: width * 0.65,
    height: width * 0.65,
    borderRadius: width * 0.325,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  heroImage: {
    width: width * 0.55,
    height: width * 0.55,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 20,
  },
  dot: {
    borderRadius: 100,
  },
  dotActive: {
    width: 28,
    height: 8,
    backgroundColor: COLORS.white,
    borderRadius: 4,
  },
  dotInactive: {
    width: 8,
    height: 8,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
  },
  tagline: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.white,
    textAlign: "center",
    marginTop: 24,
    lineHeight: 32,
  },
  taglineSubtext: {
    fontSize: 15,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    marginTop: 8,
  },

  // AUTH CARD SECTION
  authCardContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  authCard: {
    backgroundColor: COLORS.glassBg,
    borderRadius: 28,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 30,
    elevation: 10,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  buttonSpacing: {
    height: 12,
  },
  buttonSpacingLarge: {
    height: 20,
  },
  
  // GLASS BUTTONS
  glassButton: {
    borderRadius: 16,
    overflow: "hidden",
  },
  glassButtonDark: {
    backgroundColor: COLORS.foreground,
  },
  glassButtonLight: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  glassButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  glassButtonText: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 12,
  },

  // GRADIENT BUTTON
  gradientButtonWrapper: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  gradientButton: {
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  gradientButtonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  
  registerText: {
    textAlign: "center",
    color: COLORS.muted,
    fontSize: 15,
    marginTop: 20,
  },
  registerLink: {
    color: COLORS.purpleDark,
    fontWeight: "700",
  },
  guestText: {
    textAlign: "center",
    color: COLORS.mutedLight,
    fontSize: 14,
    fontWeight: "600",
    marginTop: 16,
    textDecorationLine: "underline",
  },
  termsText: {
    textAlign: "center",
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: 12,
    marginTop: 20,
    lineHeight: 18,
    paddingHorizontal: 20,
  },
  termsLink: {
    color: COLORS.white,
    fontWeight: "600",
  },

  // ========================
  // AUTH SCREEN STYLES
  // ========================
  authScrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  authHeaderArea: {
    paddingTop: 16,
    paddingHorizontal: 28,
    paddingBottom: 32,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    alignSelf: "flex-start",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  backButtonText: {
    fontSize: 15,
    color: COLORS.white,
    fontWeight: "600",
  },
  authTitle: {
    fontSize: 36,
    fontWeight: "800",
    color: COLORS.white,
    marginBottom: 12,
    lineHeight: 44,
  },
  authSubtitle: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.8)",
    lineHeight: 24,
  },
  
  // GLASS CARD FORM
  glassCard: {
    backgroundColor: COLORS.glassLight,
    marginHorizontal: 20,
    borderRadius: 28,
    padding: 28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 10,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.8)",
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.foreground,
    marginBottom: 10,
    letterSpacing: 0.2,
  },
  inputWrapper: {
    borderRadius: 14,
    overflow: "hidden",
  },
  input: {
    backgroundColor: COLORS.secondary,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 16,
    color: COLORS.foreground,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: 24,
    marginTop: -8,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: COLORS.purpleDark,
    fontWeight: "600",
  },
  submitButton: {
    marginTop: 8,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 28,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 13,
    color: COLORS.mutedLight,
    fontWeight: "500",
  },
  socialButtonsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
  socialButtonSmall: {
    width: 72,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  socialButtonSmallDark: {
    backgroundColor: COLORS.foreground,
  },
  socialButtonSmallLight: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  switchText: {
    textAlign: "center",
    color: COLORS.muted,
    fontSize: 15,
    marginTop: 28,
  },
  switchLink: {
    color: COLORS.purpleDark,
    fontWeight: "700",
  },
});

export default LoginPage;
