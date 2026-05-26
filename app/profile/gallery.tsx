import { ScrollView, View, Text, Image } from 'react-native';
import { Stack } from 'expo-router';

const images = [
  'https://geregeguild.app/4.jpg',
  'https://geregeguild.app/2.jpg',
  'https://geregeguild.app/3.jpg',
  'https://geregeguild.app/7.jpg',
  'https://geregeguild.app/8.jpg',
  'https://geregeguild.app/9.jpg',
];

export default function Gallery() {
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Gallery',
          headerStyle: { backgroundColor: '#0A0A0A' },
          headerTintColor: '#C5A059',
          headerTitleStyle: { fontFamily: 'SpaceGrotesk' },
        }}
      />
      <ScrollView className="flex-1 bg-ink" contentContainerStyle={{ padding: 24, gap: 24 }}>
        <View style={{ gap: 4 }}>
          <Text className="text-gold font-heading" style={{ fontSize: 10, letterSpacing: 4, textTransform: 'uppercase' }}>
            Gallery
          </Text>
          <Text className="text-cream font-heading" style={{ fontSize: 36, lineHeight: 36 }}>
            The Mongolian <Text className="text-gold">Plateau</Text>
          </Text>
        </View>

        <Text className="text-cream font-sans" style={{ fontSize: 16, lineHeight: 26, opacity: 0.85 }}>
          The raw beauty of the Mongolian plateau captured in its most authentic moments.
        </Text>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {images.map((uri) => (
            <Image
              key={uri}
              source={{ uri }}
              style={{ width: '48%', aspectRatio: 4 / 5, borderRadius: 16 }}
              resizeMode="cover"
            />
          ))}
        </View>
      </ScrollView>
    </>
  );
}
