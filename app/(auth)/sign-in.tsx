import { ScrollView,View,Image,Text, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { icons, images } from "../../constants";
import { useState } from "react";
import InputField from "@/components/InputField";
import CustomButton from "@/components/CustomButton";
import { router } from "expo-router";

const SignIn = () => {

    const inicioSession = () => {
        if(form.user && form.password) {
            console.log("Iniciando sesión...", form);
            router.replace("/sign-up")
        }else{
            Alert.alert("Error","Por favor ingresa usuario y contraseña")
        }
    }

    

    const [form, setForm] = useState({
        user: '',
        password:'',
    });

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1 bg-white"
        >
        <ScrollView className="flex-1 bg-white">
                    <View className="flex-1 bg-white">
                        <View>
                            <Image
                                source={images.signUpCar}
                                className="w-full h-96"
                            />
                            <Text className="text-2xl text-black font-JakartaSemiBold
                            absolute bottom-1 mt-2 left-5"> Inicio de sesion</Text>
                        </View>
                        <View className="p-5 mt-5">
                            <InputField
                                label="Usuario"
                                placeholder="Ingresa tu usuario"
                                icon={icons.person}
                                placeholderTextColor="#9CA3AF"
                                value={form.user}
                                onChangeText={(value) => setForm({ ...form, user: value })}
                            />   
                            <InputField
                                label="Contraseña"
                                placeholder="Ingresa tu contraseña"
                                 placeholderTextColor="#9CA3AF"
                                icon={icons.lock}
                                secureTextEntry={true}
                                value={form.password}
                                onChangeText={(value) => setForm({ ...form, password: value })}
                            />  

                            <CustomButton 
                                title="Iniciar Sesión"
                                onPress={()=>{inicioSession()}}
                                className="mt-7"
                            />
                            <View className="flex-row justify-center mt-10">
                                <Text className="text-gray-600 font-JakartaMedium">Version 1.0.0</Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
    )
};

export default SignIn;
