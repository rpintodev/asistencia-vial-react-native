import { View,Text, TouchableOpacity,Image } from "react-native";
import { router } from "expo-router";
import { icons } from "../../../constants";
const HomeDriver = () => {
    return (
        <View className="flex-1 items-center justify-center bg-white">
                <View className="w-full flex-row justify-start p-5">
                    <TouchableOpacity onPress={()=>{router.replace("/(auth)/sign-up")}}>
                        <Image
                            source={icons.out}
                            className="w-6 h-6"
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>
            <Text>
                Hello, Home Driver!
            </Text>
        </View>
    )
};

export default HomeDriver;