import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import DynamicRenderer from '../components/DynamicRenderer';
import { fetchUIFromServer } from '../services/api'

const DynamicScreen = ({ route }) => {
    const loginJson = {
        type: "screen",
        style: {
            flex: 1,
            backgroundColor: "#f8f9fa",
            padding: 20,
        },
        children: [
            {
                type: "view",
                style: {
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    shadowColor: '#000',
                },
                children: [
                    // Logo / Title Section
                    {
                        type: "text",
                        content: "Welcome Back",
                        style: {
                            fontSize: 32,
                            fontWeight: "bold",
                            color: "#1a1a1a",
                            textAlign: "center",
                            marginBottom: 8,
                        },
                    },
                    {
                        type: "text",
                        content: "Sign in to continue",
                        style: {
                            fontSize: 16,
                            color: "#666",
                            textAlign: "center",
                            marginBottom: 40,
                        },
                    },

                    // Form Card (Better UI)
                    {
                        type: "view",
                        style: {
                            width: "100%",
                            maxWidth: 400,
                            backgroundColor: "#ffffff",
                            borderRadius: 16,
                            padding: 24,
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.1,
                            shadowRadius: 10,
                            elevation: 8,
                        },
                        children: [
                            {
                                type: "input",
                                id: "email",
                                placeholder: "Email Address",
                                placeholderTextColor: 'grey',
                                keyboardType: "email-address",
                                style: {
                                    borderWidth: 1,
                                    borderColor: "#ddd",
                                    borderRadius: 10,
                                    padding: 14,
                                    fontSize: 16,
                                    marginBottom: 16,
                                },
                            },
                            {
                                type: "input",
                                id: "password",
                                placeholder: "Password",
                                placeholderTextColor: 'grey',
                                secureTextEntry: true,
                                style: {
                                    color: '#000',
                                    borderWidth: 1,
                                    borderColor: "#ddd",
                                    borderRadius: 10,
                                    padding: 14,
                                    fontSize: 16,
                                    marginBottom: 24,
                                },
                            },

                            // Login Button
                            {
                                type: "button",
                                text: "Login",
                                action: "login",
                                style: {
                                    backgroundColor: "#000000",
                                    paddingVertical: 16,
                                    borderRadius: 10,
                                    marginBottom: 16,
                                },
                            },

                            // Forgot Password
                            {
                                type: "button",
                                text: "Forgot Password?",
                                action: "forgot_password",
                                style: {
                                    backgroundColor: "transparent",
                                    paddingVertical: 10,
                                },
                            },
                        ],
                    },
                ],
            },
        ],
    };

    const homeJson = {
        type: "screen",
        style: {
            flex: 1,
            backgroundColor: "#f8f9fa"
        },
        children: [
            {
                type: "view",
                style: { padding: 16 },
                children: [
                    {
                        type: "text",
                        content: "Hello, Dev 👋",
                        style: {
                            fontSize: 28,
                            fontWeight: "bold",
                            marginBottom: 6
                        }
                    },
                    {
                        type: "text",
                        content: "JSON-Driven UI Dashboard",
                        style: {
                            fontSize: 18,
                            color: "#666",
                            marginBottom: 24
                        }
                    },
                    {
                        type: "text",
                        content: "Benefits of JSON-Driven UI",
                        style: {
                            fontSize: 20,
                            fontWeight: "600",
                            marginBottom: 12
                        }
                    },
                    {
                        type: "view",
                        style: {
                            backgroundColor: "#fff",
                            padding: 16,
                            borderRadius: 12,
                            marginBottom: 24
                        },
                        children: [
                            { type: "text", content: "✅ Instant UI Updates without App Store release" },
                            { type: "text", content: "✅ Easy A/B Testing & Personalization" },
                            { type: "text", content: "✅ Faster development & iteration" },
                            { type: "text", content: "✅ Consistent UI across platforms" },
                            { type: "text", content: "✅ Backend controlled UI & logic" },
                        ]
                    },

                    {
                        type: "text",
                        content: "What We CAN Do",
                        style: {
                            fontSize: 20,
                            fontWeight: "600",
                            marginBottom: 12
                        }
                    },
                    {
                        type: "view",
                        style: {
                            backgroundColor: "#fff",
                            padding: 16,
                            borderRadius: 12,
                            marginBottom: 24
                        },
                        children: [
                            { type: "text", content: "• Dynamic Forms & Screens" },
                            { type: "text", content: "• Real-time UI changes" },
                            { type: "text", content: "• Conditional rendering based on user data" },
                            { type: "text", content: "• A/B Testing different layouts" },
                            { type: "text", content: "• Server-driven navigation & actions" },
                        ]
                    },

                    {
                        type: "text",
                        content: "What We CANNOT Do (Yet)",
                        style: {
                            fontSize: 20,
                            fontWeight: "600",
                            marginBottom: 12
                        }
                    },
                    {
                        type: "view",
                        style: {
                            backgroundColor: "#fff",
                            padding: 16,
                            borderRadius: 12,
                            marginBottom: 24
                        },
                        children: [
                            { type: "text", content: "• Highly complex animations (limited)" },
                            { type: "text", content: "• Heavy GPU-intensive graphics" },
                            { type: "text", content: "• Very custom native modules" },
                            { type: "text", content: "• Poor performance on low-end devices if not optimized" },
                            { type: "text", content: "• Full offline experience without proper caching" },
                        ]
                    },

                ]
            }
        ]
    };

    const [uiJson, setUiJson] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUI = async () => {
            // const data = await fetchUIFromServer(route.params?.screen || 'home');
            setUiJson(loginJson);
            setLoading(false);
        };
        loadUI();
    }, []);

    const handleAction = async (action, data) => {
        console.log('Action Triggered:', action);
        console.log('Form Data:', data);
        setUiJson(homeJson);


    };

    if (loading) {
        return <ActivityIndicator size="large" style={{ flex: 1, }} />;
    }

    if (!uiJson) {
        return <Text>Failed to load UI</Text>;
    }

    return <DynamicRenderer json={uiJson} onAction={handleAction} />;
};

export default DynamicScreen;