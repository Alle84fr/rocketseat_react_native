
import {Image, View, TouchableOpacity} from "react-native"
// ./ porque está na mesma pasta que o index
import {styless} from "./styles"
/* trabalhar com ícone
 para ver a lista, colocar cursor entre chaves, ctrl espaço
 site: https://icons.expo.fyi/Index - mostra icones e bibliotecas*/
import {MaterialIcons} from "@expo/vector-icons"
import {colors} from "@/styles/color"
// o componete não é default, então é chamado de outra forma, é chamada de importação nomeada, pega o nome da criação do componete
import { Category } from "@/components/category/index_com" 

export default function Index(){

    {/*Apenas um único retorno sempre */}

    return (
        <View style={styless.container}>

            <View style = {styless.header}>
                <Image source={require("@/assets_arq/logo_afr.png")} style={styless.logo}/>

                {/* toucha... faz o ícone ficar transparente quando mouse em cima
                0 = totalmente opaco e 1 totalmente colorido */}
                <TouchableOpacity activeOpacity={0.5}>
                    <MaterialIcons name="add" size={32} color={colors.orange[25]} />
                </TouchableOpacity>

            </View>

            <Category/>

        </View>
    )
}