import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Produtos() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>sobre o app</Text>
            <Link href="/" asChild >
                <Button title="voltar para home" />
            </Link>

            <Link href="/sobre" asChild >
                <Button title="ir para sobre" />
            </Link>

            <Link href="/contato" asChild >
                <Button title="ir para contato" />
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