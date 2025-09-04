import { TouchableOpacity, Text, View } from "react-native";
import { useRouter } from "expo-router";
import Colors from '@/styles/theme';
import Layout from '@/styles/layout';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronRightIcon } from 'react-native-heroicons/outline';

type Props = {
  item: {
    nome: string;
    codigo: string | number;
  };
};

export function ButtonHome({ item }: Props) {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.push(`/model/${item.codigo}`)}
      activeOpacity={0.9}
      accessibilityRole="button"
      accessibilityLabel={`Abrir modelos de ${item.nome}`}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      style={{ marginBottom: 12 }}
    >
      <LinearGradient
        colors={["#fff", "#f8fafc"]}
        style={{
          paddingVertical: 16,
          paddingHorizontal: Layout.screenPadding,
          borderRadius: 12,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 4,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text style={{ fontSize: 16, color: Colors.textDark, fontWeight: '700' }}>{item.nome}</Text>
        <View style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
          <ChevronRightIcon size={20} color="#6b7280" />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};
