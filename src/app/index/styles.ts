// separando estrutura de estilo, qui só estilo

import {View,StyleSheet} from "react-native";
// ../ é voltando uma pasta, ../ outra pasta
import {colors} from "@/styles/color"

//agora tem de exportar para outro file
export const styless = StyleSheet.create({
    container: {
        //colocando flex de 1 pega referência de toda tela, se tira a referência é dos elementos
        flex: 1,

        //espaçamento com base o topo
        paddingTop: 62,

    },

    title: {
        fontSize: 45,
        color: colors.green[25],
    },

    para: {
        fontWeight: "bold",
        color: colors.violet[25],
        fontSize: 25,
    },

    header: {
        // estaçamento na horizontal
        paddingHorizontal: 25,
        // 100% largura
        width: "100%",
        // em linha
        flexDirection: "row",
        // alinha o elemnto filho ao principal, com space-between fica cada um de um lado (um à direita ou à esquerda da tela)
        justifyContent: "space-between",
        // centralizando
        alignItems:"center",
        // magem do btn
        marginBottom: 32,
    },

    logo: {
        height:34,
        width: 41,
        // ajuste sem costar img - contain
        // juste costando img - cover
        // esticando - stretch
        // centraliza sem dimencionar - center
        resizeMode: "contain"
    },
})