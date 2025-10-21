import { SafeAreaView } from "react-native-safe-area-context";
import { Text, TouchableOpacity, View, Image } from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import { vehicles,icons } from "../../constants";
import CustomButton from "@/components/CustomButton";
const CarSelect = () => {
    const [selectedVehicle, setSelectedVehicle] = useState<number | null>(null);

    const handleVehicleSelect = (vehicleId: number) => {
        console.log(`Vehículo seleccionado: ${vehicleId}`);
        setSelectedVehicle(vehicleId);
    };

    return(
        <SafeAreaView className="flex-1 bg-white">
            <View className="w-full flex-row justify-start p-5">
                <TouchableOpacity onPress={()=>{router.replace("/(auth)/sign-in")}}>
                    <Image
                        source={icons.out}
                        className="w-6 h-6"
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            </View>

            <View className="flex-1 px-6 mt-5">
                <View className="mb-8">
                    <Text className="text-3xl font-bold text-gray-900 text-center mb-2 font-JakartaBold" >
                        Seleccione el Vehículo
                    </Text>
                    <Text className="text-gray-600 text-center text-base font-JakartaSemiBold">
                        Escoja el tipo de vehículo segun el turno correspondiente
                    </Text>
                </View>

                <View className="space-y-12">
                    {vehicles.map((vehicle, index) => {
                        const isSelected = selectedVehicle === vehicle.id;

                        return (
                            <TouchableOpacity
                                key={vehicle.id}
                                onPress={() => handleVehicleSelect(vehicle.id)}
                                className="items-center"
                                activeOpacity={0.7}
                            >
                                {/* Imagen del vehículo sin tarjeta */}
                                <View className={`w-40 h-40 rounded-2xl justify-center items-center ${
                                    isSelected ? 'border-4 border-[#0286FF]' : 'border-4 border-transparent'
                                }`}>
                                    <Image
                                        source={vehicle.image}
                                        style={{ width: 180, height: 180 }} // Tamaño exacto
                                        resizeMode="contain"
                                    />
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>
            
            {selectedVehicle && (
                <View className="px-6 pb-8 pt-4 bg-transparent">
                    <CustomButton
                        onPress={() => router.replace("/(root)/(tabs)/home-driver")}
                        title="Continuar"
                        className="w-11/12 mt-10 mb-5"
                    />
                </View>
            )}
        </SafeAreaView>
    )
};

export default CarSelect;
