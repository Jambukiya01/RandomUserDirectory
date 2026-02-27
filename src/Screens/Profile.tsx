import React, { useEffect, useState, useCallback, memo } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    ActivityIndicator,
    TouchableOpacity,
    Alert,
} from "react-native";
import { User } from "../Model/UserModel";
import { navigate } from "../Nabigation/Navigation";
import { setSession } from "../Storage/sessionSlice";
import { useDispatch } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "../Component/SearchBar";

const RESULTS_PER_PAGE = 20;
const SEED = "fresher-app";


const Profile = () => {
    const dispatch = useDispatch();
    const [users, setUsers] = useState<User[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    const filteredUsers = users.filter(user => {
        const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
        return fullName.includes(searchQuery.toLowerCase());
    });

    useEffect(() => {
        fetchUsers(1);
    }, []);

    const fetchUsers = async (pageNumber: number) => {
        try {
            pageNumber === 1 ? setLoading(true) : setLoadingMore(true);

            const response = await fetch(
                `https://randomuser.me/api/?results=${RESULTS_PER_PAGE}&page=${pageNumber}&seed=${SEED}`
            );

            const json = await response.json();

            if (json.results.length < RESULTS_PER_PAGE) {
                setHasMore(false);
            }
            console.log("json.results", json.results);
            if (json.results.length < 1) Alert.alert("API was not working right now please try again letter.")
            setUsers(prev =>
                pageNumber === 1
                    ? json.results
                    : [...prev, ...json.results]
            );

            setPage(pageNumber);
            dispatch(setSession({ UserData: json.results }));
        } catch (error) {
            console.log("Pagination error:", error);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    };

    const handleLoadMore = () => {
        if (!loadingMore && hasMore) {
            fetchUsers(page + 1);
        }
    };

    const renderFooter = () => {
        if (!loadingMore || searchQuery) return null;
        return (
            <View style={{ padding: 15 }}>
                <ActivityIndicator size="small" color="red" />
            </View>
        );
    };

    const renderItem = useCallback(({ item }: { item: User }) => {
        return <UserCard user={item} onPress={() => navigate("ProfileDetail", { user: item })} />;
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <SearchBar query={searchQuery} onChange={setSearchQuery} placeholder="Search users..." />
            {loading ? (
                <ActivityIndicator size="large" color="red" />
            ) : (
                <FlatList
                    data={filteredUsers}
                    keyExtractor={(item) => item.login.uuid}
                    renderItem={renderItem}
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={renderFooter}
                    initialNumToRender={10}
                    windowSize={5}
                    removeClippedSubviews
                />
            )}
        </SafeAreaView>
    );
};

export default Profile;

const UserCard = memo(({ user, onPress }: { user: User, onPress: () => void }) => {
    return (
        <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
            <Image source={{ uri: user.picture.large }} style={styles.image} />
            <View style={styles.infoContainer}>
                <Text style={styles.name}>
                    {user.name.title} {user.name.first} {user.name.last}
                </Text>
                <Text style={styles.text}>Age: {user.dob.age}</Text>
                <Text style={styles.text}>Email: {user.email}</Text>
                <Text style={styles.text}>
                    {user.location.city}, {user.location.country}
                </Text>
            </View>
        </TouchableOpacity>
    );
});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f4f6f8",
    },
    card: {
        backgroundColor: "white",
        margin: 12,
        borderRadius: 12,
        padding: 15,
        flexDirection: "row",
        elevation: 3,
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    infoContainer: {
        flex: 1,
        marginLeft: 15,
    },
    name: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 6,
    },
    text: {
        fontSize: 14,
        marginBottom: 3,
        color: "#444",
    },
});

