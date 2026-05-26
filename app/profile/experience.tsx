import { ScrollView, View, Text, Image } from 'react-native';
import { Stack } from 'expo-router';

export default function Experience() {
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'The Experience',
          headerStyle: { backgroundColor: '#0A0A0A' },
          headerTintColor: '#C5A059',
          headerTitleStyle: { fontFamily: 'SpaceGrotesk' },
        }}
      />
      <ScrollView className="flex-1 bg-ink" contentContainerStyle={{ padding: 24, gap: 24 }}>
        {/* Hero image in place of the video — /ride.mp4 is not renderable on mobile as a background */}
        <Image
          source={{ uri: 'https://geregeguild.app/4.jpg' }}
          style={{ width: '100%', height: 260, borderRadius: 0 }}
          resizeMode="cover"
        />

        <View style={{ gap: 4 }}>
          <Text className="text-gold font-heading" style={{ fontSize: 10, letterSpacing: 4, textTransform: 'uppercase' }}>
            The Journey
          </Text>
          <Text className="text-cream font-heading" style={{ fontSize: 36, lineHeight: 38 }}>
            Authentic travel{'\n'}
            <Text className="text-gold" style={{ fontStyle: 'italic' }}>experiences.</Text>
          </Text>
        </View>

        <Text className="text-cream font-sans" style={{ fontSize: 16, lineHeight: 26 }}>
          Our journeys are curated to reveal the authentic soul of Mongolia, connecting you with local traditions and breathtaking landscapes at a comfortable, meaningful pace.
        </Text>
      </ScrollView>
    </>
  );
}
