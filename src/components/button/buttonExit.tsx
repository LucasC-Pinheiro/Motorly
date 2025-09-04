
import { TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/hooks/useAuth";
import React from "react";
import Colors from '@/styles/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRightOnRectangleIcon } from 'react-native-heroicons/outline';


type Props = {
  children?: React.ReactNode;
};

export function ButtonExit({ children }: Props) {
  const router = useRouter();
  const { signOut } = useAuth();
  const [loading, setLoading] = React.useState(false);

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
      router.replace("/auth/signIn");
    } catch (e) {
      // opcional: mostrar erro
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableOpacity
      onPress={handleSignOut}
      disabled={loading}
      accessibilityRole="button"
      accessibilityLabel="Sair do aplicativo"
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      style={{ opacity: loading ? 0.8 : 1 }}
    >
      <LinearGradient
        colors={[Colors.accentRed, '#f97373']}
        style={{
          width: 56,
          height: 56,
          borderRadius: 28,
          alignItems: 'center',
          justifyContent: 'center',
          elevation: 6,
        }}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <ArrowRightOnRectangleIcon size={22} color="#fff" />
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}
