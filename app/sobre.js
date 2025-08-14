import { View, Text, Button, Image, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>sobre o app</Text>

            <Image style={styles.image} source ={require('../assets/public/selena.jpg')} />

            <Text style={styles.texto}>Selena Quintanilla foi mais do que uma estrela — ela foi um ícone da música, da moda e da cultura latina. Este app é uma homenagem à sua vida, seu legado e sua luz que continua a brilhar. Aqui, você encontrará curiosidades, músicas, fotos, vídeos e momentos marcantes da eterna Rainha do Tejano.</Text>
            <Text style={styles.texto}>Explore, relembre e celebre o talento inesquecível de Selena. Porque como ela mesma disse:</Text>
            <Text style={styles.frase}>"Se você tem um sonho, não deixe ninguém tirar ele de você"</Text>

            <Link href="/" asChild >
                <Button title="voltar para home" />
            </Link>

            <Link href="/produtos" asChild >
                <Button title="ir para produtos" />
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
    texto: {
        fontSize: 18,
        color: "#C0C0C0" 
    },
    frase: {
        fontSize: 25,
        fontWeight: "bold",
        color: "#6A0DAD" 
    },
    image: {
        width: 384,
        height: 195,
        borderWidth: 5,
        borderColor: '#6A0DAD',
        margin: 16,
    },
});