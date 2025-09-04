// src/app/(auth)/signIn.tsx
import { View, Text, TextInput, TouchableOpacity, Alert, ImageBackground } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "expo-router";

import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRightIcon } from 'react-native-heroicons/outline';

import InputSignIn from "@/components/inputs/inputSignIn";

type FormData = {
  username: string;
  password: string;
};

export default function SignIn() {
  const { control, handleSubmit } = useForm<FormData>();
  const { signIn } = useAuth();
  const router = useRouter();

  const onSubmit = async (data: FormData) => {
    try {
      await signIn(data.username, data.password);
      // Redireciona para Home
      router.replace("/(app)/home");
    } catch (error: any) {
      // Mostra erro da API
      Alert.alert("Erro", error.message || "Erro no login");
    }
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1950&q=80' }}
      className="flex-1"
      resizeMode="cover"
    >
      {/* Overlay escuro em gradiente para melhorar contraste */}
      <LinearGradient
        colors={["rgba(0,0,0,0.6)", "rgba(3,3,181,0.15)"]}
        start={[0, 0]}
        end={[1, 1]}
        style={{ flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' }}
      >
        {/* Card semitransparente para agrupar inputs */}
        <View style={{ width: '100%', maxWidth: 420, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: 20, alignItems: 'center' }}>
          <Text className="text-2xl font-bold mb-6 text-white">Login</Text>

          <Controller
            control={control}
            name="username"
            rules={{ required: true }}
            render={({ field: { onChange, value } }) => (
              <InputSignIn
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            rules={{ required: true }}
            render={({ field: { onChange, value } }) => (
              <InputSignIn
                placeholder="Senha"
                value={value}
                onChangeText={onChange}
              />
            )}
          />

          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            style={{ width: '100%', borderRadius: 8, overflow: 'hidden', marginTop: 8 }}
          >
            <LinearGradient
              colors={['#1e3a8a', '#3b82f6']}
              start={[0, 0]}
              end={[1, 1]}
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 12 }}
            >
              <Text style={{ color: 'white', fontWeight: '700', marginRight: 8 }}>Entrar</Text>
              <ArrowRightIcon size={20} color="white" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}