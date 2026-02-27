import React, { useMemo, useState } from "react";
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    Image,
    TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import { navigate } from "../Nabigation/Navigation";
import { User } from "../Model/UserModel";
import SearchBar from "../Component/SearchBar";

const SavedUsers = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const users = useSelector(
        (state: any) => state.session.UserData
    );
    const userList = users ?? [];

    const filteredUsers = useMemo(() =>
        users.filter((user: User) =>
            `${user.name.first} ${user.name.last}`.toLowerCase().includes(searchQuery.toLowerCase())
        ),
        [users, searchQuery]
    );

    return (
        <SafeAreaView style={styles.container}>
            <SearchBar query={searchQuery} onChange={setSearchQuery} placeholder="Search saved users..." />

            {userList.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No users stored in Redux</Text>
                </View>
            ) : (
                <FlatList
                    data={filteredUsers}
                    keyExtractor={(item) => item.login.uuid}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.card}
                            activeOpacity={0.8}
                            onPress={() => navigate("ProfileDetail", { user: item })}>
                            <Image
                                source={{ uri: item.picture.thumbnail }}
                                style={styles.image}
                            />
                            <View>
                                <Text style={styles.name}>
                                    {item.name.first} {item.name.last}
                                </Text>
                                <Text style={styles.email}>{item.email}</Text>
                            </View>
                        </TouchableOpacity>
                    )}
                />
            )}
        </SafeAreaView>
    );
};

export default SavedUsers;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f4f6f8",
    },
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    emptyText: {
        fontSize: 16,
        color: "#777",
    },
    card: {
        flexDirection: "row",
        backgroundColor: "white",
        margin: 10,
        padding: 12,
        borderRadius: 10,
        alignItems: "center",
        elevation: 2,
    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 15,
    },
    name: {
        fontSize: 16,
        fontWeight: "600",
    },
    email: {
        fontSize: 13,
        color: "#666",
    },
});