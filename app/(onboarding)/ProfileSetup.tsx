import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
    Bell,
    Camera,
    ChevronDown,
    Globe,
    MapPin,
    Phone,
    User,
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const ProfileSetupScreen: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleContinue = () => {
    router.push('/(onboarding)/doYouHavePet');
  };

  const handleSkip = () => {
    router.push('/(onboarding)/doYouHavePet');
  };

  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <LinearGradient
        colors={['#F5F3FF', '#EDE9FE', '#FAFAFA']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Background Decorations */}
      <View style={styles.decorationTop} />
      <View style={styles.decorationBottom} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            <View style={styles.progressTrack}>
              <LinearGradient
                colors={['#8B5CF6', '#A78BFA']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.progressFill}
              />
            </View>
            <Text style={styles.progressText}>Step 1 of 2</Text>
          </View>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Let's set up your</Text>
            <Text style={styles.headerTitleAccent}>PetLink profile</Text>
            <Text style={styles.headerSubtitle}>
              This helps us personalize your experience and keep your pets safe.
            </Text>
          </View>

          {/* Glass Card Form */}
          <View style={styles.card}>
            {/* Avatar Upload */}
            <View style={styles.avatarContainer}>
              <View style={styles.avatarOuter}>
                <View style={styles.avatarInner}>
                  <Text style={styles.avatarEmoji}>🐾</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.cameraButton} activeOpacity={0.8}>
                <LinearGradient
                  colors={['#8B5CF6', '#A78BFA']}
                  style={styles.cameraButtonGradient}
                >
                  <Camera size={16} color="#FFFFFF" strokeWidth={2.5} />
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* Name Fields */}
            <View style={styles.nameRow}>
              <View style={styles.nameField}>
                <Text style={styles.label}>FIRST NAME</Text>
                <View style={styles.inputContainer}>
                  <View style={styles.inputIcon}>
                    <User size={14} color="#94A3B8" strokeWidth={2} />
                  </View>
                  <TextInput
                    value={firstName}
                    onChangeText={setFirstName}
                    placeholder="John"
                    placeholderTextColor="#94A3B8"
                    style={styles.input}
                  />
                </View>
              </View>
              <View style={styles.nameField}>
                <Text style={styles.label}>LAST NAME</Text>
                <View style={styles.inputContainer}>
                  <View style={styles.inputIcon}>
                    <User size={14} color="#94A3B8" strokeWidth={2} />
                  </View>
                  <TextInput
                    value={lastName}
                    onChangeText={setLastName}
                    placeholder="Doe"
                    placeholderTextColor="#94A3B8"
                    style={styles.input}
                  />
                </View>
              </View>
            </View>

            {/* Location */}
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>CITY / LOCATION</Text>
              <View style={styles.inputContainer}>
                <View style={styles.inputIcon}>
                  <MapPin size={14} color="#94A3B8" strokeWidth={2} />
                </View>
                <TextInput
                  value={location}
                  onChangeText={setLocation}
                  placeholder="San Francisco, CA"
                  placeholderTextColor="#94A3B8"
                  style={styles.input}
                />
              </View>
            </View>

            {/* Optional Fields Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Optional</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Phone */}
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>PHONE NUMBER</Text>
              <View style={styles.inputContainer}>
                <View style={styles.inputIcon}>
                  <Phone size={14} color="#94A3B8" strokeWidth={2} />
                </View>
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="+1 (555) 000-0000"
                  placeholderTextColor="#94A3B8"
                  keyboardType="phone-pad"
                  style={styles.input}
                />
              </View>
              <Text style={styles.helperText}>
                Used only for service updates & emergencies
              </Text>
            </View>

            {/* Language */}
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>PREFERRED LANGUAGE</Text>
              <TouchableOpacity activeOpacity={0.7}>
                <View style={styles.selectContainer}>
                  <View style={styles.inputIcon}>
                    <Globe size={14} color="#94A3B8" strokeWidth={2} />
                  </View>
                  <Text style={styles.selectText}>English (US)</Text>
                  <ChevronDown size={16} color="#94A3B8" />
                </View>
              </TouchableOpacity>
            </View>

            {/* Notifications Toggle */}
            <TouchableOpacity
              style={styles.toggleContainer}
              activeOpacity={0.7}
              onPress={() => setNotificationsEnabled(!notificationsEnabled)}
            >
              <View style={styles.toggleLeft}>
                <Bell size={16} color="#8B5CF6" strokeWidth={2} />
                <Text style={styles.toggleText}>Enable pet care reminders</Text>
              </View>
              <View
                style={[
                  styles.toggleTrack,
                  notificationsEnabled
                    ? styles.toggleTrackActive
                    : styles.toggleTrackInactive,
                ]}
              >
                <View
                  style={[
                    styles.toggleThumb,
                    notificationsEnabled
                      ? styles.toggleThumbActive
                      : styles.toggleThumbInactive,
                  ]}
                />
              </View>
            </TouchableOpacity>
          </View>

          {/* Continue Button */}
          <TouchableOpacity 
            style={styles.continueButton} 
            activeOpacity={0.9}
            onPress={handleContinue}
          >
            <LinearGradient
              colors={['#8B5CF6', '#A78BFA']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.continueButtonGradient}
            >
              <Text style={styles.continueButtonText}>Continue</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Skip Option */}
          <TouchableOpacity 
            style={styles.skipButton} 
            activeOpacity={0.7}
            onPress={handleSkip}
          >
            <Text style={styles.skipButtonText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F3FF',
  },
  decorationTop: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 160,
    height: 160,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 80,
  },
  decorationBottom: {
    position: 'absolute',
    bottom: 80,
    left: -20,
    width: 128,
    height: 128,
    backgroundColor: 'rgba(167, 139, 250, 0.1)',
    borderRadius: 64,
  },
  scrollView: {
    flex: 1,
    zIndex: 10,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 24,
  },
  progressTrack: {
    flex: 1,
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    width: '50%',
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
    lineHeight: 30,
  },
  headerTitleAccent: {
    fontSize: 24,
    fontWeight: '700',
    color: '#8B5CF6',
    lineHeight: 30,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
    lineHeight: 20,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  avatarOuter: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#EDE9FE',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(139, 92, 246, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DDD6FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 24,
  },
  cameraButton: {
    position: 'absolute',
    bottom: -4,
    right: '50%',
    marginRight: -52,
    width: 32,
    height: 32,
    borderRadius: 16,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  cameraButtonGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  nameField: {
    flex: 1,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  inputContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: 12,
    zIndex: 1,
  },
  input: {
    flex: 1,
    height: 44,
    paddingLeft: 38,
    paddingRight: 12,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    fontSize: 14,
    color: '#1E293B',
  },
  helperText: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 6,
  },
  selectContainer: {
    height: 44,
    paddingLeft: 38,
    paddingRight: 12,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectText: {
    flex: 1,
    fontSize: 14,
    color: '#1E293B',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '500',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  toggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1E293B',
  },
  toggleTrack: {
    width: 48,
    height: 28,
    borderRadius: 14,
    padding: 2,
  },
  toggleTrackActive: {
    backgroundColor: '#8B5CF6',
  },
  toggleTrackInactive: {
    backgroundColor: '#CBD5E1',
  },
  toggleThumb: {
    width: 24,
    height: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleThumbActive: {
    marginLeft: 'auto',
  },
  toggleThumbInactive: {
    marginLeft: 0,
  },
  continueButton: {
    marginTop: 20,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  continueButtonGradient: {
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  skipButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  skipButtonText: {
    fontSize: 14,
    color: '#64748B',
  },
});

export default ProfileSetupScreen;