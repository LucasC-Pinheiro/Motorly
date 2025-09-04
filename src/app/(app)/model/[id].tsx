import React from 'react';
import { useEffect, useState } from 'react';

import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams } from 'expo-router';

import { getModels } from '@/api/cars';

import { ButtonId } from '@/components/button/buttonId';
import ScreenBackground from '@/components/ScreenBackground';
import Colors from '@/styles/theme';

export default function Models() {
  const params = useLocalSearchParams();
  const { id } = params as { id: string };

  const [models, setModels] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const res = await getModels(id);
        if (mounted) setModels(res?.modelos || []);
      } catch (e) {
        console.error(e);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    if (id) load();
    return () => { mounted = false };
  }, [id]);

  return (
  <ScreenBackground baseColors={[Colors.deepDark, Colors.slate]}>
      <LinearGradient colors={[Colors.overlayStart, Colors.overlayEnd] as any} style={{ flex: 1, padding: 16, paddingTop: 96 }}>
        <View className="flex-row items-center mb-3">
          <ButtonId />
          <Text className="text-white text-lg font-bold mt-5">Modelos</Text>
        </View>

        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <FlatList
            data={models}
            keyExtractor={(item) => String(item.codigo)}
            renderItem={({ item }) => (
              <View className="py-3 border-b border-white/6">
                <Text className="text-white">{item.nome}</Text>
              </View>
            )}
          />
        )}
      </LinearGradient>
  </ScreenBackground>
  );
}
