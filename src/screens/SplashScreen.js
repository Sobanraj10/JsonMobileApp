import React, { useEffect } from "react";
import { View, Text } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SplashScreen = ({ navigation }) => {
    useEffect(() => {
        const checkLogin = async () => {
            const token = await AsyncStorage.getItem("token");

            setTimeout(() => {
                if (token) {
                    navigation.replace("App");
                } else {
                    navigation.replace("Auth");
                }
            }, 1500);
        };

        checkLogin();
    }, []);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>My App</Text>
        </View>
    );
};

export default SplashScreen;