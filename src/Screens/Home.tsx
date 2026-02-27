import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { navigate } from "../Nabigation/Navigation";

const Home = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>User Directory App</Text>
            <Text style={styles.subtitle}>
                Browse users and view stored session data
            </Text>

            <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => navigate("Profile")}
            >
                <Text style={styles.buttonText}>Browse Users</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => navigate("SavedUsers")}
            >
                <Text style={styles.buttonText}>View Saved Users</Text>
            </TouchableOpacity>
        </View>
    );
};

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f6f8",
        padding: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 14,
        color: "#666",
        marginBottom: 40,
        textAlign: "center",
    },
    primaryButton: {
        width: "80%",
        backgroundColor: "#e53935",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 20,
    },
    secondaryButton: {
        width: "80%",
        backgroundColor: "#3949ab",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
    },
    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    },
});