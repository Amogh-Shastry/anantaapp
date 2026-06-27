import React, { useState } from 'react';
import { ScrollView, View, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_META,
  SUPPORTED_LANGUAGES,
  type Consent,
  type LanguageCode,
} from '@ananta/types';
import { Button, ControlledTextField, Display, Icon, Typography } from '../../components/ui';
import { useI18n } from '../../providers/I18nProvider';
import { useAuth } from '../../providers/AuthProvider';
import { useRepositories } from '../../data/container';
import { palette } from '../../theme/tokens';

const FormSchema = z.object({
  name: z.string().min(1, 'Please tell us your name.'),
  dateOfBirth: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use the format YYYY-MM-DD.'),
  birthPlace: z.string().min(1, 'Where were you born?'),
  birthTime: z.string().optional().or(z.literal('')),
});
type FormValues = z.infer<typeof FormSchema>;

export function OnboardingScreen() {
  const { strings, language, setLanguage } = useI18n();
  const { setUser } = useAuth();
  const repos = useRepositories();
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(language ?? DEFAULT_LANGUAGE);
  const [consented, setConsented] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { control, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    // Validate as the user types so `formState.isValid` updates and the submit
    // button can enable (default 'onSubmit' mode leaves isValid false → deadlock).
    mode: 'onChange',
    defaultValues: { name: '', dateOfBirth: '', birthPlace: '', birthTime: '' },
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      const consent: Consent = {
        privacyPolicyAccepted: true,
        memoryEnabled: true,
        rememberLifeGoals: true,
        rememberFamilyContext: false,
        rememberCareer: true,
        rememberMoodHistory: true,
        rememberPrayerRequests: false,
        analyticsEnabled: false,
      };
      const user = await repos.user.completeOnboarding({
        birthDetails: {
          name: values.name,
          dateOfBirth: values.dateOfBirth,
          birthPlace: values.birthPlace,
          birthTime: values.birthTime ? values.birthTime : null,
        },
        preferredLanguage: selectedLang,
        consent,
      });
      setLanguage(selectedLang);
      setUser(user); // onboardingCompleted=true ⟶ RootNavigator switches to Main
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <LinearGradient colors={['#f4f1ea', '#ece8df']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Progress + close header */}
        <View style={{ paddingHorizontal: 24, paddingTop: 8 }}>
          <View className="flex-row items-center justify-between">
            <Typography variant="title" className="text-ink" style={{ color: palette.ink, fontSize: 20 }}>
              Ananta
            </Typography>
            <Icon name="close" size={22} color={palette.ink} />
          </View>
          <View className="h-1 rounded-full bg-ivory-dim mt-3 overflow-hidden">
            <View style={{ width: '40%', height: '100%', backgroundColor: palette.gold }} />
          </View>
        </View>

        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Display className="text-center text-ink" style={{ color: palette.ink, fontSize: 30 }}>
            {strings.onboarding.title}
          </Display>
          <Typography variant="body" className="text-center text-ink/55 mt-2 mb-md" style={{ color: 'rgba(26,28,28,0.55)' }}>
            {strings.onboarding.subtitle}
          </Typography>

          <View className="gap-md">
            <ControlledTextField
              control={control}
              name="name"
              label={strings.onboarding.name}
              placeholder={strings.onboarding.namePlaceholder}
              icon="account-outline"
            />
            <ControlledTextField
              control={control}
              name="dateOfBirth"
              label={strings.onboarding.dob}
              placeholder="YYYY-MM-DD"
              icon="calendar-outline"
              autoCapitalize="none"
            />
            <ControlledTextField
              control={control}
              name="birthPlace"
              label={strings.onboarding.birthPlace}
              placeholder={strings.onboarding.birthPlacePlaceholder}
              icon="map-marker-outline"
            />
            <ControlledTextField
              control={control}
              name="birthTime"
              label={strings.onboarding.birthTime}
              hint={strings.onboarding.optional}
              placeholder="HH:mm"
              icon="clock-outline"
              autoCapitalize="none"
            />

            {/* Language selector */}
            <View className="gap-2">
              <Typography variant="label" className="text-ink/70 normal-case tracking-normal">
                {strings.onboarding.language}
              </Typography>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
                {SUPPORTED_LANGUAGES.map((code) => {
                  const active = selectedLang === code;
                  return (
                    <Pressable
                      key={code}
                      onPress={() => setSelectedLang(code)}
                      className="px-4 py-2.5 rounded-full border"
                      style={{
                        borderColor: active ? palette.gold : palette.ivoryDim,
                        backgroundColor: active ? 'rgba(212,175,55,0.12)' : '#ffffff',
                      }}
                    >
                      <Typography variant="body" className="text-sm" style={{ color: palette.ink }}>
                        {LANGUAGE_META[code].nativeName}
                      </Typography>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>

            {/* Consent */}
            <Pressable className="flex-row items-start gap-3 mt-2" onPress={() => setConsented((v) => !v)}>
              <View
                className="w-11 h-6 rounded-full p-0.5 justify-center"
                style={{ backgroundColor: consented ? palette.lotus : palette.ivoryDim }}
              >
                <View
                  className="w-5 h-5 rounded-full bg-white"
                  style={{ alignSelf: consented ? 'flex-end' : 'flex-start' }}
                />
              </View>
              <Typography variant="caption" className="flex-1 text-ink/60" style={{ color: 'rgba(26,28,28,0.6)' }}>
                {strings.onboarding.consent}
              </Typography>
            </Pressable>
          </View>

          <View className="mt-lg">
            <Button
              label={strings.onboarding.submit}
              variant="light"
              loading={submitting}
              // Only gate on consent; let handleSubmit validate on press and
              // surface inline field errors instead of a silently-disabled button.
              disabled={!consented || submitting}
              iconRight={<Icon name="arrow-right" size={18} color={palette.ivory} />}
              onPress={handleSubmit(onSubmit)}
            />
            <Typography variant="caption" className="text-center text-ink/40 mt-sm">
              {strings.onboarding.footnote}
            </Typography>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}
