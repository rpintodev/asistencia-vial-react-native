import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Platform, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import CustomButton from "@/components/CustomButton";
import InputField from "@/components/InputField";
import { icons } from "@/constants";

const SignUp = () => {

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        username: "",
        idrol:"",
        nombre: "",
        apellido: "",
        telefono: "",
        firma: "",
        foto: "",
        email: "",
        contraseña: "",
    });

    const signUp = () => {
        console.log("Registrando usuario...", form);
        router.replace("/(auth)/car-select");
    }

    const onPressVerify = () => {
        setLoading(true);

        if (!form.username || !form.nombre || !form.apellido || 
            !form.telefono || !form.email 
            || !form.contraseña) {

            Alert.alert("Error", "Por favor, completa todos los campos");
            setLoading(false);
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.email)) {
            Alert.alert("Error", "Por favor, ingresa un correo electrónico válido");
            setLoading(false);
            return;
        }

        setLoading(false);
        signUp();
    }

    const handleSelectPhoto = () => {
        // Lógica para seleccionar foto (usando ImagePicker u otra librería)
        console.log("Seleccionar foto de perfil");
    }

    return (
            <KeyboardAwareScrollView
                className="flex-1 bg-white"
                contentContainerStyle={{ paddingBottom: 32 }}
                keyboardShouldPersistTaps="handled"
                enableOnAndroid
                extraScrollHeight={40}
            >
                <View className="bg-white">
                    <View className="relative w-full h-[225px] bg-gray-50 justify-center items-center">
                        <TouchableOpacity 
                            onPress={handleSelectPhoto}
                            className="items-center justify-center"
                        >
                            {form.foto ? (
                                // Si ya tiene foto, mostrarla
                                <View className="relative">
                                    <Image 
                                        source={{ uri: form.foto }} 
                                        className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
                                    />
                                    <View className="absolute bottom-2 right-2 bg-blue-500 rounded-full p-2">
                                        <Image 
                                            source={icons.plus}
                                            className="w-5 h-5"
                                            tintColor="white"
                                        />
                                    </View>
                                </View>
                            ) : (
                                // Si no tiene foto, mostrar placeholder
                                <View className="items-center">
                                    <View className="w-32 h-32 bg-gray-200 rounded-full border-4 border-gray-300 border-dashed justify-center items-center">
                                        <Image 
                                            source={icons.plus}
                                            className="w-6 h-6"
                                            tintColor="#9CA3AF"
                                        />
                                    </View>
                                   
                                </View>
                            )}
                        </TouchableOpacity>

                        <Text className="text-2xl text-black font-JakartaSemiBold absolute bottom-5 left-5">
                            Create Your Account
                        </Text>
                    </View>
                    
                    <View className="ml-5 mr-5 mt-1 mb-5">
                        <InputField
                            label="Username"
                            placeholder="Ingresa el nombre de usuario"
                            placeholderTextColor="#9CA3AF"
                            icon={icons.user}
                            value={form.username}
                            onChangeText={(value) => setForm({ ...form, username: value })}
                        />
                        <InputField
                            label="Nombre"
                            placeholder="Ingresa el nombre"
                            placeholderTextColor="#9CA3AF"
                            icon={icons.person}
                            value={form.nombre}
                            onChangeText={(value) => setForm({ ...form, nombre: value })}
                        />
                        <InputField
                            label="Apellido"
                            placeholder="Ingresa el apellido"
                            placeholderTextColor="#9CA3AF"
                            icon={icons.person}
                            value={form.apellido}
                            onChangeText={(value) => setForm({ ...form, apellido: value })}
                        />
                        <InputField
                            label="Telefono"
                            placeholder="Ingresa el telefono"
                            placeholderTextColor="#9CA3AF"
                            icon={icons.phone}
                            value={form.telefono}
                            onChangeText={(value) => setForm({ ...form, telefono: value })}
                        />
                    <InputField
                        label="Contraseña"
                        placeholder="Ingresa la contraseña"
                        placeholderTextColor="#9CA3AF"
                        icon={icons.lock}
                        secureTextEntry={true}
                        textContentType="password"
                        value={form.contraseña}
                        onChangeText={(value) => setForm({ ...form, contraseña: value })}
                    />
                        <InputField
                            label="Email"
                            placeholder="Ingresa el email"
                            placeholderTextColor="#9CA3AF"
                            icon={icons.email}
                            textContentType="emailAddress"
                            value={form.email}
                            onChangeText={(value) => setForm({ ...form, email: value })}
                        />
                        
                        <CustomButton
                            title="Sign Up"
                            onPress={onPressVerify}
                            className="mt-6"
                        />

                    </View>
                </View>
            </KeyboardAwareScrollView>
        
    );
};

export default SignUp;