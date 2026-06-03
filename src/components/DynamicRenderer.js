import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Alert,
    Image,
    FlatList,
} from 'react-native';

const DynamicRenderer = ({ json, onAction }) => {

    const [formData, setFormData] = useState({});

    const handleInputChange = (id, value) => {
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const renderComponent = (component) => {
        if (!component?.type) return null;

        const { type, style, children, ...props } = component;

        switch (type.toLowerCase()) {
            case 'view':
            case 'screen':
                return (
                    <View style={style} {...props}>
                        {children?.map((child, index) => (
                            <React.Fragment key={index}>
                                {renderComponent(child)}
                            </React.Fragment>
                        ))}
                    </View>
                );

            case 'scrollview':
                return (
                    <ScrollView style={style} {...props}>
                        {children?.map((child, index) => (
                            <React.Fragment key={index}>
                                {renderComponent(child)}
                            </React.Fragment>
                        ))}
                    </ScrollView>
                );

            case 'text':
                return (
                    <Text style={style} {...props}>
                        {props.content || props.text}
                    </Text>
                );

            case 'input':
                return (
                    <TextInput
                        style={[styles.input, style]}
                        placeholder={props.placeholder}
                        value={formData[props.id] || ''}
                        onChangeText={(text) => handleInputChange(props.id, text)}
                        keyboardType={props.keyboardType}
                        secureTextEntry={props.secureTextEntry}
                        {...props}
                    />
                );

            case 'button':
                return (
                    <TouchableOpacity
                        style={[styles.button, style]}
                        onPress={() => onAction?.(props.action, formData)}
                    >
                        <Text style={styles.buttonText}>
                            {props.text || props.content}
                        </Text>
                    </TouchableOpacity>
                );

            case 'image':
                return (
                    <Image
                        source={{ uri: props.source }}
                        style={style}
                        {...props}
                    />
                );

            case 'flatlist':
                return (
                    <FlatList
                        data={component.data || []}
                        keyExtractor={(item) => item.id?.toString()}
                        numColumns={component.numColumns || 2}
                        renderItem={({ item }) => renderComponent({ ...component.renderItem, data: item })}
                        contentContainerStyle={component.style}
                        showsVerticalScrollIndicator={false}
                        {...component.props}
                    />
                );

            default:
                console.warn(`Unsupported component: ${type}`);
                return null;
        }
    };

    return renderComponent(json);
};

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        borderRadius: 8,
        marginVertical: 8,
        backgroundColor: '#fff',
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginVertical: 10,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});

export default DynamicRenderer;