import { UserIcon } from "react-native-heroicons/outline";
import { TextInput, View } from "react-native";

interface InputSignInProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export default function InputSignIn({ value, onChangeText, placeholder = "Usuário" }: InputSignInProps) {
  return (
    
  <View className="flex-row items-center bg-graphite rounded-2xl border border-textSecondary/20 px-4 py-2 mb-4 shadow-md border-slate-100">
  <UserIcon size={20} color="#B0B0B0" />
  <TextInput
    placeholder={placeholder}
    placeholderTextColor="#B0B0B0"
    secureTextEntry={placeholder === "Senha"}
    className="ml-3 flex-1 text-textMain bg-graphite text-white" // aqui garante fundo sólido
    value={value}
    onChangeText={onChangeText}
  />
  </View>

  );
}
