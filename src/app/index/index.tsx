import {Text, View} from "react-native"
// ./ porque está na mesma pasta que o index
import {styless} from "./styles"


export default function Index(){

    {/*Apenas um único retorno sempre */}

    return (
        <View style={styless.container}>
            <Text style={styless.title}>Saluton Cominkanto</Text>
            <Text style={styless.para}>Aless</Text>
        </View>
    )
}