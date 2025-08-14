import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Contato() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>sobre o app</Text>

            <Link href="/" asChild >
                <Button title="voltar para home" />
            </Link>

            <Link href="/produtos" asChild >
                <Button title="ir para produtos" />
            </Link>

            <Link href="/sobre" asChild >
                <Button title="ir para sobre" />
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#8d5b9cff" 
    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#6A0DAD" 
    },
    
});