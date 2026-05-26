import { ScrollView, View, Text, Image, Linking, Pressable } from 'react-native';
import { Stack } from 'expo-router';

const features = [
  {
    title: 'City & Culture',
    description: "Explore Ulaanbaatar's vibrant life and ancient monasteries across the country.",
  },
  {
    title: 'Historic Landmarks',
    description: 'Journey through historic sites that shaped the great Mongol Empire.',
  },
  {
    title: 'All Seasons',
    description: "Experience Mongolia's beauty in summer's bloom or winter's pristine white.",
  },
];

export default function About() {
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'About',
          headerStyle: { backgroundColor: '#0A0A0A' },
          headerTintColor: '#C5A059',
          headerTitleStyle: { fontFamily: 'SpaceGrotesk' },
        }}
      />
      <ScrollView className="flex-1 bg-ink" contentContainerStyle={{ padding: 24, gap: 24 }}>
        <View style={{ borderLeftWidth: 4, borderLeftColor: '#C5A059' }}>
          <Image
            source={{ uri: 'https://geregeguild.app/1.jpg' }}
            style={{ width: '100%', height: 320 }}
            resizeMode="cover"
          />
        </View>
        <View style={{ gap: 4 }}>
          <Text className="text-gold font-heading" style={{ fontSize: 10, letterSpacing: 4, textTransform: 'uppercase' }}>
            Our Vision
          </Text>
          <Text className="text-cream font-heading" style={{ fontSize: 36, lineHeight: 36 }}>
            Beyond the{' '}
            <Text className="text-gold">Guild</Text>
          </Text>
        </View>

        <Text className="text-cream font-sans" style={{ fontSize: 16, lineHeight: 26 }}>
          We create immersive journeys through Mongolia's diverse landscapes—from vibrant city hotspots and sacred monasteries to the raw beauty of the wilderness, spanning every season.
        </Text>

        <View style={{ gap: 20 }}>
          {features.map((f) => (
            <View key={f.title} style={{ gap: 4 }}>
              <Text className="text-gold font-heading" style={{ fontSize: 18 }}>{f.title}</Text>
              <Text className="text-cream font-sans" style={{ fontSize: 14, lineHeight: 22, opacity: 0.8 }}>{f.description}</Text>
            </View>
          ))}
        </View>

        <View style={{ gap: 8 }}>
          <Text className="text-cream font-heading" style={{ fontSize: 20 }}>Vanya A.</Text>
          <Text className="text-gold font-sans" style={{ fontSize: 10, letterSpacing: 4, textTransform: 'uppercase' }}>Lead Guide</Text>
        </View>

        <Pressable
          onPress={() => Linking.openURL('https://www.facebook.com/bazarvaana')}
          accessibilityLabel="Connect with us on Facebook"
          className="bg-charcoal"
          style={{ padding: 16, alignItems: 'center' }}
        >
          <Text className="text-cream font-heading" style={{ fontSize: 12, letterSpacing: 3, textTransform: 'uppercase' }}>
            Connect with us on Facebook
          </Text>
        </Pressable>
      </ScrollView>
    </>
  );
}
