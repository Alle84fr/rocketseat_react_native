import { colors } from "@/styles/color"
import{StyleSheet} from "react-native"


export const styles_com= StyleSheet.create({

    container: {
        flexDirection: "row",
        alignItems: "center",
        //espaçamento entre componetes
        gap: 5,

    },

    name: {
        fontSize: 16,
        /* enumeração ou nome devem ser entre ""
        thin/extra light/ quase transparente = 100
        ultra light/ muito fina = 200
        light/fina = 300
        regular/padrão/normal = 400 
        medium/ pouco grossa = 500
        semi bold/demi bold/ intermediária = 600
        bold/negrito = 700
        extra bold. bem grossa = 800
        black/heavy/máx espessura = 900
        nem todas fontes tem todos os pesos - geralmebte é 400 e 700
        */
        fontWeight: "600",
        color: colors.withe[50]
    }
})