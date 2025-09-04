import React from 'react';
import { useEffect, useState } from 'react';

import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import ScreenBackground from '@/components/ScreenBackground';
import Colors from '@/styles/theme';

import { useAuth } from "@/hooks/useAuth";
import { getBrands } from '@/api/cars';

import { ButtonHome } from '@/components/button/buttonsHome';
import { ButtonExit } from '@/components/button/buttonExit';
import SearchBar from '@/components/inputs/searchBar';

export default function Home() {
  const { user } = useAuth();

  const [brands, setBrands] = useState<Array<any>>([]);
  const [loading, setLoading] = useState(false);
  


  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const data = await getBrands();
        if (mounted) setBrands(data);
      } catch (e) {
        console.error(e);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false };
  }, []);

  return (
    <ScreenBackground baseColors={[Colors.primaryDark, Colors.primary]}>
      <LinearGradient colors={[Colors.overlayStart, Colors.overlayEnd] as any} style={{ flex: 1, padding: 16, paddingTop: 96, marginTop: 26 }}>
      {/* Welcome card */}
      <View style={{ backgroundColor: Colors.cardBg, padding: 16, borderRadius: 12, marginBottom: 12 }}>
        <Text style={{ fontSize: 20, fontWeight: '700', color: Colors.textDark }}>Bem-vindo ao</Text>
        <Text style={{ fontSize: 28, fontWeight: '800', color: Colors.primary }}>Car Explorer</Text>
        {user && (
          <Text style={{ marginTop: 8, fontSize: 14, color: '#334155' }}>Olá, {user.name} 👋</Text>
        )}
      </View>

      <View style={{ width: '100%', maxWidth: 640, alignSelf: 'center' }}>
        <SearchBar/>
        <Text style={{ 
          fontSize: 18, 
          fontWeight: '600', 
          marginBottom: 8, 
          color: '#fff' 
          }}>Marcas</Text>

        {loading ? (
          <ActivityIndicator />
        ) : (
          <FlatList
            data={brands}
            keyExtractor={(item) => String(item.codigo)}
            contentContainerStyle={{ paddingBottom: 120 }}
            renderItem={({ item }) => (
              <ButtonHome item={item} />
            )}
          />
        )}

      </View>

      {/* Botão de saida flutuante */}
      <View style={{
        position: 'absolute',
        right: 16,
        bottom: 24,
      }}>
        <ButtonExit />
      </View>
      </LinearGradient>
    </ScreenBackground>
  );
}
