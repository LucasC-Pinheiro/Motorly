import React, { useEffect, useState } from 'react';
import {
  View,
  TextInput,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { getBrands } from '@/api/cars';

import Colors from '@/styles/theme';
import Layout from '@/styles/layout';

import { MagnifyingGlassIcon } from 'react-native-heroicons/outline';

type Brand = {
  nome: string;
  codigo: string | number;
};

type Props = {
  placeholder?: string;
  onSelect?: (item: Brand) => void;
};

export function SearchBar({ placeholder = 'Pesquisar marcas...', onSelect }: Props) {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [filtered, setFiltered] = useState<Brand[]>([]);
  const [query, setQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const data = await getBrands();
        if (mounted) {
          setBrands(data);
          setFiltered(data);
        }
      } catch (e) {
        console.error('Erro ao buscar marcas', e);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSearch = (text: string) => {
    setQuery(text);
    if (!text) {
      setFiltered(brands);
      return;
    }
    const q = text.toLowerCase();
    const results = brands.filter((b) => (b.nome || '').toLowerCase().includes(q));
    setFiltered(results);
  };

  const handleSelect = (item: Brand) => {
    if (onSelect) return onSelect(item);
    router.push(`/model/${item.codigo}`);
  };

  return (
    <View className="w-full" style={{ maxWidth: Layout.maxContentWidth || 640 }}>
      <View className="absolute left-3 top-3 z-10" pointerEvents="none">
        <MagnifyingGlassIcon size={20} color={'#9ca3af'} />
      </View>
      <TextInput
        value={query}
        onChangeText={handleSearch}
        placeholder={placeholder}
        placeholderTextColor={'#9ca3af'}
        accessibilityLabel="Pesquisar marcas"
        className="h-12 rounded-lg px-3 pl-10 text-base"
        style={{ backgroundColor: Colors.cardBg, borderWidth: 1, borderColor: 'rgba(0,0,0,0.04)' }}
        returnKeyType="search"
      />


      {loading ? (
        <ActivityIndicator style={{ marginTop: 12 }} />
      ) : (
        (query && query.trim().length > 0) ? (
          <FlatList
            data={filtered}
            keyExtractor={(item) => String(item.codigo)}
            className="mt-3"
            style={{ maxHeight: 300 }}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => handleSelect(item)}
                accessibilityRole="button"
                accessibilityLabel={`Abrir modelos de ${item.nome}`}
                className="py-3 px-3 rounded-md mb-2"
                style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
              >
                <Text className="text-base font-semibold" style={{ color: Colors.white }}>{item.nome}</Text>
              </TouchableOpacity>
            )}
            ListEmptyComponent={() => (
              <View style={{ paddingVertical: 12 }}>
                <Text style={{ color: '#e5e7eb' }}>Nenhuma marca encontrada.</Text>
              </View>
            )}
          />
        ) : null
      )}
    </View>
  );
}

export default SearchBar;