import { ScrollView, View, Text, Image } from 'react-native';
import { Stack } from 'expo-router';

const reviews = [
  {
    name: 'NJ Kessler',
    content:
      "An absolute masterclass in Mongolian travel. Despite fuel shortages, Vanya's herculean efforts ensured our winter expedition was a total success. His local knowledge and English fluency are exceptional.",
    rating: 5,
    image: 'https://geregeguild.app/5.jpg',
  },
  {
    name: 'Fletcher Bradford',
    content:
      'Staying with nomadic families and visiting reindeer herders was life-changing. One of the most memorable things I\'ve ever done. Vanya was more than a guide; he became a friend.',
    rating: 5,
    image: 'https://geregeguild.app/6.jpg',
  },
];

export default function Reviews() {
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Reviews',
          headerStyle: { backgroundColor: '#0A0A0A' },
          headerTintColor: '#C5A059',
          headerTitleStyle: { fontFamily: 'SpaceGrotesk' },
        }}
      />
      <ScrollView className="flex-1 bg-ink" contentContainerStyle={{ padding: 24, gap: 24 }}>
        <View style={{ gap: 4 }}>
          <Text className="text-gold font-heading" style={{ fontSize: 10, letterSpacing: 4, textTransform: 'uppercase' }}>
            Testimonials
          </Text>
          <Text className="text-cream font-heading" style={{ fontSize: 36, lineHeight: 36 }}>
            Voices of the <Text className="text-gold">Journey</Text>
          </Text>
        </View>

        <Text className="text-cream font-sans" style={{ fontSize: 15, lineHeight: 24, opacity: 0.7 }}>
          Honest stories from those who ventured into the wild with us.
        </Text>

        <View style={{ gap: 16 }}>
          {reviews.map((review) => (
            <View
              key={review.name}
              className="bg-charcoal"
              style={{ borderRadius: 16, padding: 20, gap: 16 }}
            >
              <Text className="text-gold font-sans" style={{ fontSize: 28, opacity: 0.3 }}>&#8220;</Text>

              <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
                <Image
                  source={{ uri: review.image }}
                  style={{ width: 72, height: 72, borderRadius: 0 }}
                  resizeMode="cover"
                />
                <View style={{ gap: 4 }}>
                  <Text className="text-cream font-heading" style={{ fontSize: 18 }}>{review.name}</Text>
                  <Text className="text-gold" style={{ fontSize: 14, letterSpacing: 2 }}>
                    {'★'.repeat(review.rating)}
                  </Text>
                </View>
              </View>

              <Text className="text-cream font-sans" style={{ fontSize: 15, lineHeight: 24, fontStyle: 'italic', opacity: 0.9 }}>
                "{review.content}"
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </>
  );
}
