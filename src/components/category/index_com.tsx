// estrutura do componete
// pressable não tem efeito visual como o de opacidade
import{Text, Pressable} from "react-native"
import {MaterialIcons} from "@expo/vector-icons"
import {colors} from "@/styles/color"
import { styles_com } from "./styles_com"

export function Category (){
    return (
        <Pressable style={styles_com.container}>
            <MaterialIcons name="code" size={16} color={colors.withe[100]} />
            <Text style={styles_com.name}>Botão</Text>
        </Pressable>
    )
}