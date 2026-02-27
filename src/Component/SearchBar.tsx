import React, { useState, useEffect } from "react";
import { View, TextInput, StyleSheet } from "react-native";

type SearchBarProps = {
    query: string;
    onChange: (text: string) => void;
    placeholder?: string;
    debounce?: number;
};

const SearchBar = ({ query, onChange, placeholder = "Search...", debounce = 300 }: SearchBarProps) => {
    const [value, setValue] = useState(query);

    useEffect(() => {
        const handler = setTimeout(() => {
            onChange(value);
        }, debounce);

        return () => clearTimeout(handler);
    }, [value, debounce, onChange]);

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={setValue}
                placeholder={placeholder}
                placeholderTextColor="#888"
            />
        </View>
    );
};

export default SearchBar;

const styles = StyleSheet.create({
    container: {
        margin: 12,
        borderRadius: 10,
        backgroundColor: "white",
        elevation: 2,
    },
    input: {
        height: 45,
        paddingHorizontal: 15,
        fontSize: 15,
        color: "#333",
    },
});