// separando estrutura de estilo, qui só estilo

import {View,StyleSheet} from "react-native";
// ../ é voltando uma pasta, ../ outra pasta
import {colors} from "../../styles/color"

//agora tem de exportar para outro file
export const styless = StyleSheet.create({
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