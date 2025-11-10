import {Text, View, StyleSheet} from "react-native";
import {colors} from "../styles/color"


export default function Index(){

    {/*Apenas um único retorno sempre */}

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Saluton Cominkanto</Text>
            <Text style={styles.para}>Aless</Text>
        </View>
    )
}

//para fazer regras de estilização

const styles = StyleSheet.create({
    container: {
        //colocando flex de 1 pega referência de toda tela, se tira a referência é dos elementos
        flex: 1,
        //centraliza vertical
        justifyContent: "center",
        //centraliza horizontal
        alignItems: "center",
        //alinha da esqueda para direita/lado
        // column é de cima para baixo
        // -reverse inverte
        // flexDirection: "row"
    },

    title: {
        fontSize: 45,
        color: colors.violet[50],
    },

    para: {
        fontWeight: "bold",
        color: colors.orange[25],
        fontSize: 25,
    }
})