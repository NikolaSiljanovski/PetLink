import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Easing,
    PanResponder,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    Vibration,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SLIDER_WIDTH = SCREEN_WIDTH - 60;
const THUMB_WIDTH = (SLIDER_WIDTH - 12) / 2;
const SLIDE_RANGE = SLIDER_WIDTH - THUMB_WIDTH - 12;

// Pet types with their details
const PET_TYPES = {
  priority: [
    { id: 'dog', emoji: '🐕', label: 'Dog', color: '#F59E0B' },
    { id: 'cat', emoji: '🐱', label: 'Cat', color: '#8B5CF6' },
    { id: 'parrot', emoji: '🦜', label: 'Parrot', color: '#10B981' },
  ],
  others: [
    { id: 'fish', emoji: '🐠', label: 'Fish', color: '#3B82F6' },
    { id: 'rabbit', emoji: '🐰', label: 'Rabbit', color: '#EC4899' },
    { id: 'hamster', emoji: '🐹', label: 'Hamster', color: '#F97316' },
    { id: 'turtle', emoji: '🐢', label: 'Turtle', color: '#14B8A6' },
    { id: 'snake', emoji: '🐍', label: 'Snake', color: '#84CC16' },
    { id: 'guinea_pig', emoji: '🐹', label: 'Guinea Pig', color: '#D946EF' },
    { id: 'bird', emoji: '🐦', label: 'Bird', color: '#06B6D4' },
    { id: 'lizard', emoji: '🦎', label: 'Lizard', color: '#65A30D' },
    { id: 'frog', emoji: '🐸', label: 'Frog', color: '#22C55E' },
    { id: 'hedgehog', emoji: '🦔', label: 'Hedgehog', color: '#A1A1AA' },
    { id: 'ferret', emoji: '🦦', label: 'Ferret', color: '#78716C' },
    { id: 'horse', emoji: '🐴', label: 'Horse', color: '#92400E' },
    { id: 'chicken', emoji: '🐔', label: 'Chicken', color: '#EA580C' },
    { id: 'duck', emoji: '🦆', label: 'Duck', color: '#0284C7' },
    { id: 'mouse', emoji: '🐭', label: 'Mouse', color: '#9CA3AF' },
    { id: 'crab', emoji: '🦀', label: 'Hermit Crab', color: '#DC2626' },
    { id: 'spider', emoji: '🕷️', label: 'Tarantula', color: '#1F2937' },
    { id: 'other', emoji: '🐾', label: 'Other', color: '#7C3AED' },
  ],
};

const DoYouHavePet: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [hasPets, setHasPets] = useState<boolean>(true);
  const [selectedPets, setSelectedPets] = useState<string[]>([]);
  
  // Animation values
  const slideAnim = useRef(new Animated.Value(SLIDE_RANGE)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const floatAnim1 = useRef(new Animated.Value(0)).current;
  const floatAnim2 = useRef(new Animated.Value(0)).current;
  const floatAnim3 = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const petCardsAnim = useRef(new Animated.Value(1)).current;
  
  // Individual pet button animations
  const petButtonAnims = useRef(
    [...PET_TYPES.priority, ...PET_TYPES.others].map(() => new Animated.Value(1))
  ).current;

  // Start animations
  useEffect(() => {
    const createFloatAnimation = (anim: Animated.Value, duration: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ])
      );
    };

    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    const glowAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    const shimmerAnimation = Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    createFloatAnimation(floatAnim1, 3000).start();
    createFloatAnimation(floatAnim2, 4000).start();
    createFloatAnimation(floatAnim3, 3500).start();
    pulseAnimation.start();
    glowAnimation.start();
    shimmerAnimation.start();

    return () => {
      floatAnim1.stopAnimation();
      floatAnim2.stopAnimation();
      floatAnim3.stopAnimation();
      pulseAnim.stopAnimation();
      glowAnim.stopAnimation();
      shimmerAnim.stopAnimation();
    };
  }, []);

  // Animate pet cards when hasPets changes
  useEffect(() => {
    Animated.spring(petCardsAnim, {
      toValue: hasPets ? 1 : 0,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, [hasPets]);

  const currentPosition = useRef(SLIDE_RANGE);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        Animated.spring(scaleAnim, {
          toValue: 1.08,
          friction: 3,
          useNativeDriver: true,
        }).start();
        Vibration.vibrate(10);
      },
      onPanResponderMove: (_, gestureState) => {
        const newValue = currentPosition.current + gestureState.dx;
        const clampedValue = Math.max(0, Math.min(SLIDE_RANGE, newValue));
        slideAnim.setValue(clampedValue);
      },
      onPanResponderRelease: (_, gestureState) => {
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }).start();

        const finalValue = currentPosition.current + gestureState.dx;
        const shouldSelectYes = finalValue > SLIDE_RANGE / 2;
        
        if (shouldSelectYes !== hasPets) {
          Vibration.vibrate(20);
          triggerBounce();
        }
        
        setHasPets(shouldSelectYes);
        currentPosition.current = shouldSelectYes ? SLIDE_RANGE : 0;
        
        Animated.spring(slideAnim, {
          toValue: shouldSelectYes ? SLIDE_RANGE : 0,
          friction: 6,
          tension: 100,
          useNativeDriver: true,
        }).start();
      },
    })
  ).current;

  const triggerBounce = () => {
    Animated.sequence([
      Animated.timing(bounceAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.spring(bounceAnim, {
        toValue: 0,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleToggle = (value: boolean) => {
    if (value === hasPets) return;
    
    Vibration.vibrate(15);
    setHasPets(value);
    currentPosition.current = value ? SLIDE_RANGE : 0;
    triggerBounce();
    
    if (!value) {
      setSelectedPets([]);
    }
    
    Animated.spring(slideAnim, {
      toValue: value ? SLIDE_RANGE : 0,
      friction: 6,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  const handlePetSelect = (petId: string, index: number) => {
    Vibration.vibrate(10);
    
    Animated.sequence([
      Animated.timing(petButtonAnims[index], {
        toValue: 0.85,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(petButtonAnims[index], {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    setSelectedPets(prev => {
      if (prev.includes(petId)) {
        return prev.filter(id => id !== petId);
      }
      return [...prev, petId];
    });
  };

  const handleContinue = () => {
    Vibration.vibrate(10);
    console.log('Selected pets:', selectedPets);
    router.replace('/(tabs)');
  };

  const handleBack = () => {
    router.back();
  };

  // Interpolations
  const thumbScale = Animated.multiply(scaleAnim, 
    bounceAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [1, 1.15],
    })
  );

  const leftLabelOpacity = slideAnim.interpolate({
    inputRange: [0, SLIDE_RANGE],
    outputRange: [0.4, 1],
  });

  const rightLabelOpacity = slideAnim.interpolate({
    inputRange: [0, SLIDE_RANGE],
    outputRange: [1, 0.4],
  });

  const shimmerTranslate = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200],
  });

  const petCardsOpacity = petCardsAnim;
  const petCardsTranslateY = petCardsAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [30, 0],
  });
  const petCardsScale = petCardsAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.95, 1],
  });
  const petCardsHeight = petCardsAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const renderPetButton = (pet: typeof PET_TYPES.priority[0], index: number, isPriority: boolean) => {
    const isSelected = selectedPets.includes(pet.id);
    const globalIndex = isPriority ? index : PET_TYPES.priority.length + index;
    
    return (
      <Animated.View
        key={pet.id}
        style={[
          isPriority ? styles.priorityPetWrapper : styles.otherPetWrapper,
          { transform: [{ scale: petButtonAnims[globalIndex] }] },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.petButton,
            isPriority && styles.petButtonPriority,
            isSelected && styles.petButtonSelected,
            isSelected && { borderColor: pet.color },
          ]}
          onPress={() => handlePetSelect(pet.id, globalIndex)}
          activeOpacity={0.7}
        >
          {isSelected && (
            <LinearGradient
              colors={[`${pet.color}20`, `${pet.color}10`]}
              style={StyleSheet.absoluteFill}
            />
          )}
          <View style={styles.petButtonContent}>
            <Text style={[
              styles.petEmoji,
              isPriority && styles.petEmojiPriority,
            ]}>
              {pet.emoji}
            </Text>
            <Text style={[
              styles.petLabel,
              isPriority && styles.petLabelPriority,
              isSelected && { color: pet.color, fontWeight: '700' },
            ]} numberOfLines={1}>
              {pet.label}
            </Text>
            {isSelected && (
              <View style={[styles.checkBadge, { backgroundColor: pet.color }]}>
                <Text style={styles.checkMark}>✓</Text>
              </View>
            )}
            {isPriority && !isSelected && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularText}>⭐ Popular</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <LinearGradient
        colors={['#F8F7FF', '#F0EDFF', '#E8E4FF', '#FAFAFA']}
        locations={[0, 0.3, 0.6, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Animated Background Orbs */}
      <Animated.View 
        style={[
          styles.orb1,
          {
            opacity: glowAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.3, 0.6],
            }),
            transform: [{
              scale: glowAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 1.2],
              }),
            }],
          },
        ]}
      >
        <LinearGradient
          colors={['rgba(139, 92, 246, 0.2)', 'rgba(139, 92, 246, 0)']}
          style={styles.orbGradient}
        />
      </Animated.View>

      <Animated.View 
        style={[
          styles.orb2,
          {
            opacity: glowAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.4, 0.2],
            }),
          },
        ]}
      >
        <LinearGradient
          colors={['rgba(167, 139, 250, 0.25)', 'rgba(167, 139, 250, 0)']}
          style={styles.orbGradient}
        />
      </Animated.View>

      {/* Floating Elements */}
      <Animated.Text 
        style={[
          styles.floatingEmoji1,
          {
            transform: [
              { translateY: floatAnim1.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -15],
              })},
              { rotate: floatAnim1.interpolate({
                inputRange: [0, 1],
                outputRange: ['0deg', '10deg'],
              })},
            ],
          },
        ]}
      >
        🐾
      </Animated.Text>
      <Animated.Text 
        style={[
          styles.floatingEmoji2,
          {
            transform: [
              { translateY: floatAnim2.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -20],
              })},
            ],
          },
        ]}
      >
        ✨
      </Animated.Text>
      <Animated.Text 
        style={[
          styles.floatingEmoji3,
          {
            transform: [
              { translateY: floatAnim3.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -12],
              })},
            ],
            opacity: floatAnim3.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0.3, 0.6, 0.3],
            }),
          },
        ]}
      >
        💜
      </Animated.Text>

      {/* Main Scrollable Content */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          !hasPets && styles.scrollContentCentered,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Premium Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressTrack}>
              <LinearGradient
                colors={['#8B5CF6', '#A78BFA', '#C4B5FD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.progressFill}
              />
              <Animated.View 
                style={[
                  styles.progressShimmer,
                  { transform: [{ translateX: shimmerTranslate }] },
                ]}
              >
                <LinearGradient
                  colors={['transparent', 'rgba(255,255,255,0.4)', 'transparent']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.shimmerGradient}
                />
              </Animated.View>
            </View>
            <View style={styles.progressBadge}>
              <Text style={styles.progressText}>2 of 2</Text>
            </View>
          </View>

          {/* Header Section */}
          <View style={styles.headerSection}>
            {/* Animated Multi-Pet Icon */}
            <Animated.View 
              style={[
                styles.iconContainer,
                { transform: [{ scale: pulseAnim }] },
              ]}
            >
              <Animated.View 
                style={[
                  styles.glowRingOuter,
                  {
                    opacity: glowAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.2, 0.5],
                    }),
                    transform: [{
                      scale: glowAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.15],
                      }),
                    }],
                  },
                ]}
              />
              
              <View style={styles.mainIconShadow}>
                <LinearGradient
                  colors={['#F5F3FF', '#EDE9FE', '#DDD6FE']}
                  style={styles.mainIconCircle}
                >
                  <View style={styles.multiPetContainer}>
                    <Text style={styles.mainEmoji}>🐕</Text>
                    <Text style={styles.mainEmojiSecond}>🐱</Text>
                  </View>
                </LinearGradient>
              </View>
              
              {/* Orbiting pet icons */}
              <Animated.View 
                style={[
                  styles.orbitingPet1,
                  {
                    transform: [{
                      rotate: glowAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0deg', '10deg'],
                      }),
                    }],
                  },
                ]}
              >
                <Text style={styles.orbitEmoji}>🦜</Text>
              </Animated.View>
              <Animated.View 
                style={[
                  styles.orbitingPet2,
                  {
                    transform: [{
                      rotate: glowAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0deg', '-10deg'],
                      }),
                    }],
                  },
                ]}
              >
                <Text style={styles.orbitEmoji}>🐰</Text>
              </Animated.View>
              <Animated.View 
                style={[
                  styles.orbitingPet3,
                  {
                    transform: [{
                      scale: bounceAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.2],
                      }),
                    }],
                  },
                ]}
              >
                <Text style={styles.orbitEmoji}>🐠</Text>
              </Animated.View>
            </Animated.View>

            {/* Premium Typography */}
            <Text style={styles.title}>Do you have pets?</Text>
            <Text style={styles.subtitle}>
              Tell us about your furry, feathery, or scaly friends! 🌟
            </Text>
          </View>

          {/* Ultra Premium Draggable Slider */}
          <View style={styles.sliderSection}>
            <View style={styles.sliderCard}>
              <View style={styles.sliderTrack}>
                <Animated.View
                  style={[
                    styles.activeFillLeft,
                    { 
                      opacity: slideAnim.interpolate({
                        inputRange: [0, SLIDE_RANGE],
                        outputRange: [0.15, 0],
                      }),
                    },
                  ]}
                >
                  <LinearGradient
                    colors={['#8B5CF6', 'transparent']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                  />
                </Animated.View>

                <Animated.View
                  style={[
                    styles.activeFillRight,
                    { 
                      opacity: slideAnim.interpolate({
                        inputRange: [0, SLIDE_RANGE],
                        outputRange: [0, 0.15],
                      }),
                    },
                  ]}
                >
                  <LinearGradient
                    colors={['transparent', '#8B5CF6']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                  />
                </Animated.View>

                <View style={styles.labelsContainer}>
                  <TouchableOpacity
                    style={styles.labelButton}
                    onPress={() => handleToggle(false)}
                    activeOpacity={0.7}
                  >
                    <Animated.Text style={[styles.labelText, { opacity: rightLabelOpacity }]}>
                      Not yet 🥺
                    </Animated.Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.labelButton}
                    onPress={() => handleToggle(true)}
                    activeOpacity={0.7}
                  >
                    <Animated.Text style={[styles.labelText, { opacity: leftLabelOpacity }]}>
                      Yes! 🎉
                    </Animated.Text>
                  </TouchableOpacity>
                </View>

                <Animated.View
                  {...panResponder.panHandlers}
                  style={[
                    styles.sliderThumb,
                    { 
                      transform: [
                        { translateX: slideAnim },
                        { scale: thumbScale },
                      ],
                    },
                  ]}
                >
                  <LinearGradient
                    colors={['#9333EA', '#8B5CF6', '#A78BFA']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.sliderThumbGradient}
                  >
                    <View style={styles.thumbShine} />
                    <Text style={styles.thumbEmoji}>🐾</Text>
                  </LinearGradient>
                </Animated.View>
              </View>
            </View>
          </View>

          {/* Pet Selection Cards - Animated */}
          {hasPets && (
            <Animated.View 
              style={[
                styles.petSelectionContainer,
                {
                  opacity: petCardsOpacity,
                  transform: [
                    { translateY: petCardsTranslateY },
                    { scale: petCardsScale },
                  ],
                },
              ]}
            >
              {/* Priority Pets Section */}
              <View style={styles.petSectionHeader}>
                <View style={styles.sectionTitleRow}>
                  <Text style={styles.sectionTitle}>Most Popular</Text>
                  <View style={styles.crownBadge}>
                    <Text style={styles.crownEmoji}>👑</Text>
                  </View>
                </View>
                <Text style={styles.sectionSubtitle}>The classics that everyone loves</Text>
              </View>

              <View style={styles.priorityPetsGrid}>
                {PET_TYPES.priority.map((pet, index) => renderPetButton(pet, index, true))}
              </View>

              {/* Other Pets Section */}
              <View style={styles.petSectionHeader}>
                <View style={styles.sectionTitleRow}>
                  <Text style={styles.sectionTitle}>More Friends</Text>
                  <Text style={styles.sectionCount}>{PET_TYPES.others.length} types</Text>
                </View>
                <Text style={styles.sectionSubtitle}>All pets are welcome here! 🌈</Text>
              </View>

              <View style={styles.otherPetsGrid}>
                {PET_TYPES.others.map((pet, index) => renderPetButton(pet, index, false))}
              </View>

              {/* Selected Count */}
              {selectedPets.length > 0 && (
                <View style={styles.selectedCountContainer}>
                  <LinearGradient
                    colors={['rgba(139, 92, 246, 0.15)', 'rgba(167, 139, 250, 0.1)']}
                    style={styles.selectedCountBadge}
                  >
                    <Text style={styles.selectedCountEmoji}>🎊</Text>
                    <Text style={styles.selectedCountText}>
                      {selectedPets.length} pet{selectedPets.length > 1 ? 's' : ''} selected
                    </Text>
                  </LinearGradient>
                </View>
              )}
            </Animated.View>
          )}

          {/* Not Yet Message */}
          {!hasPets && (
            <Animated.View 
              style={[
                styles.notYetContainer,
                {
                  opacity: petCardsAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 0],
                  }),
                },
              ]}
            >
              <Text style={styles.notYetEmoji}>🏠</Text>
              <Text style={styles.notYetTitle}>No pets yet?</Text>
              <Text style={styles.notYetText}>
                No worries! You can add your furry friends anytime from your profile settings.
              </Text>
            </Animated.View>
          )}
        </View>
      </ScrollView>

      {/* Fixed Bottom Buttons */}
      <View style={[styles.bottomButtonsContainer, { paddingBottom: insets.bottom + 16 }]}>
        <LinearGradient
          colors={['rgba(248, 247, 255, 0)', 'rgba(248, 247, 255, 0.9)', '#F8F7FF']}
          style={styles.bottomGradient}
        />
        
        {/* Helper Text */}
        <Text style={styles.helperText}>
          {hasPets 
            ? selectedPets.length > 0 
              ? `Ready to continue with ${selectedPets.length} pet${selectedPets.length > 1 ? 's' : ''}!`
              : 'Select your pets above • You can add more later'
            : 'You can add pets anytime from your profile'
          }
        </Text>

        {/* Premium Continue Button */}
        <TouchableOpacity 
          style={styles.continueButton} 
          activeOpacity={0.9} 
          onPress={handleContinue}
        >
          <LinearGradient
            colors={
              hasPets && selectedPets.length > 0 
                ? ['#7C3AED', '#8B5CF6', '#A78BFA']
                : ['#9CA3AF', '#A1A1AA', '#D4D4D8']
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.continueButtonGradient}
          >
            <View style={styles.buttonShine} />
            <Text style={styles.continueButtonText}>
              {hasPets && selectedPets.length > 0 
                ? `Continue with ${selectedPets.length} Pet${selectedPets.length > 1 ? 's' : ''}` 
                : hasPets 
                  ? 'Select Your Pets'
                  : 'Continue Without Pets'
              }
            </Text>
            {(hasPets && selectedPets.length > 0) || !hasPets ? (
              <Text style={styles.buttonArrow}>→</Text>
            ) : null}
          </LinearGradient>
        </TouchableOpacity>

        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton} 
          activeOpacity={0.7} 
          onPress={handleBack}
        >
          <Text style={styles.backButtonText}>← Go back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7FF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 200,
  },
  scrollContentCentered: {
    paddingBottom: 220,
  },
  orb1: {
    position: 'absolute',
    top: -50,
    right: -80,
    width: 250,
    height: 250,
    borderRadius: 125,
    overflow: 'hidden',
  },
  orb2: {
    position: 'absolute',
    bottom: 100,
    left: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    overflow: 'hidden',
  },
  orbGradient: {
    width: '100%',
    height: '100%',
  },
  floatingEmoji1: {
    position: 'absolute',
    top: 100,
    left: 20,
    fontSize: 24,
    opacity: 0.3,
    zIndex: 1,
  },
  floatingEmoji2: {
    position: 'absolute',
    top: 60,
    right: 40,
    fontSize: 18,
    opacity: 0.4,
    zIndex: 1,
  },
  floatingEmoji3: {
    position: 'absolute',
    top: 150,
    right: 30,
    fontSize: 16,
    zIndex: 1,
  },
  content: {
    flex: 1,
    zIndex: 10,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  progressTrack: {
    flex: 1,
    height: 8,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    width: '100%',
    height: '100%',
    borderRadius: 4,
  },
  progressShimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  shimmerGradient: {
    width: 100,
    height: '100%',
  },
  progressBadge: {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  progressText: {
    fontSize: 12,
    color: '#7C3AED',
    fontWeight: '700',
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    position: 'relative',
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowRingOuter: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 2,
    borderColor: 'rgba(139, 92, 246, 0.2)',
  },
  mainIconShadow: {
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  mainIconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  multiPetContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mainEmoji: {
    fontSize: 32,
    marginRight: -6,
  },
  mainEmojiSecond: {
    fontSize: 28,
  },
  orbitingPet1: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ECFDF5',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orbitingPet2: {
    position: 'absolute',
    bottom: 2,
    left: -8,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orbitingPet3: {
    position: 'absolute',
    bottom: -6,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orbitEmoji: {
    fontSize: 13,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1E1B4B',
    textAlign: 'center',
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  sliderSection: {
    marginBottom: 20,
  },
  sliderCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 22,
    padding: 5,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  sliderTrack: {
    position: 'relative',
    height: 56,
    borderRadius: 17,
    backgroundColor: '#F1F5F9',
    overflow: 'hidden',
  },
  activeFillLeft: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: '50%',
  },
  activeFillRight: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    width: '50%',
  },
  labelsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
  },
  labelButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E1B4B',
  },
  sliderThumb: {
    position: 'absolute',
    top: 5,
    bottom: 5,
    left: 0,
    width: THUMB_WIDTH,
    borderRadius: 13,
    overflow: 'hidden',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  sliderThumbGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
  },
  thumbEmoji: {
    fontSize: 24,
  },
  petSelectionContainer: {
    marginBottom: 8,
  },
  petSectionHeader: {
    marginBottom: 10,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E1B4B',
  },
  crownBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  crownEmoji: {
    fontSize: 14,
  },
  sectionCount: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  priorityPetsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  priorityPetWrapper: {
    flex: 1,
  },
  otherPetsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  otherPetWrapper: {
    width: (SCREEN_WIDTH - 40 - 32) / 4,
  },
  petButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 14,
    padding: 10,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    overflow: 'hidden',
  },
  petButtonPriority: {
    padding: 14,
    borderRadius: 18,
  },
  petButtonSelected: {
    borderWidth: 2,
    shadowOpacity: 0.1,
  },
  petButtonContent: {
    alignItems: 'center',
    position: 'relative',
  },
  petEmoji: {
    fontSize: 26,
    marginBottom: 4,
  },
  petEmojiPriority: {
    fontSize: 36,
    marginBottom: 6,
  },
  petLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#4B5563',
    textAlign: 'center',
  },
  petLabelPriority: {
    fontSize: 13,
  },
  checkBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  popularBadge: {
    marginTop: 6,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  popularText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#7C3AED',
  },
  selectedCountContainer: {
    alignItems: 'center',
    marginTop: 6,
  },
  selectedCountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 8,
  },
  selectedCountEmoji: {
    fontSize: 16,
  },
  selectedCountText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7C3AED',
  },
  notYetContainer: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  notYetEmoji: {
    fontSize: 50,
    marginBottom: 12,
  },
  notYetTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E1B4B',
    marginBottom: 8,
  },
  notYetText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
  },
  bottomButtonsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  bottomGradient: {
    position: 'absolute',
    top: -30,
    left: 0,
    right: 0,
    bottom: 0,
  },
  helperText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 12,
    fontWeight: '500',
  },
  continueButton: {
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 10,
  },
  continueButtonGradient: {
    height: 56,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    gap: 8,
  },
  buttonShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  buttonArrow: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  backButton: {
    marginTop: 12,
    alignItems: 'center',
    paddingVertical: 8,
  },
  backButtonText: {
    fontSize: 14,
    color: '#7C3AED',
    fontWeight: '600',
  },
});

export default DoYouHavePet;