import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProfileDetail = () => {
    const route = useRoute<any>();
    const { user } = route.params;

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll}>
                <Image source={{ uri: user.picture.large }} style={styles.image} />

                <Text style={styles.name}>
                    {user.name.title} {user.name.first} {user.name.last}
                </Text>

                <View style={styles.section}>
                    <Text style={styles.label}>Gender</Text>
                    <Text style={styles.value}>{user.gender}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>Age</Text>
                    <Text style={styles.value}>{user.dob.age}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>Email</Text>
                    <Text style={styles.value}>{user.email}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>Phone</Text>
                    <Text style={styles.value}>{user.phone}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>Cell</Text>
                    <Text style={styles.value}>{user.cell}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>Location</Text>
                    <Text style={styles.value}>
                        {user.location.street.number} {user.location.street.name}
                    </Text>
                    <Text style={styles.value}>
                        {user.location.city}, {user.location.state}
                    </Text>
                    <Text style={styles.value}>
                        {user.location.country} - {user.location.postcode}
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default ProfileDetail;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f4f6f8",
    },
    scroll: {
        alignItems: "center",
        padding: 20,
    },
    image: {
        width: 140,
        height: 140,
        borderRadius: 70,
        marginBottom: 15,
    },
    name: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 20,
    },
    section: {
        width: "100%",
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 12,
        elevation: 2,
    },
    label: {
        fontSize: 13,
        color: "#888",
    },
    value: {
        fontSize: 15,
        marginTop: 4,
    },
});