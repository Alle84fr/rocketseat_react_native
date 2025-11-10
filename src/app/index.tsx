import {Text, View} from "react-native";


export default function Index(){

    {/*Apenas um único retorno sempre */}

    return (
        <View>
            <Text style={{color: "#ffafcc", fontWeight:"bold"}}>Saluton Cominkanto</Text>
            <Text style={{fontSize:45}}>Aless</Text>
        </View>
    )
}

//para fazer regras de estilização

const styles = StyleSheet.create({
    title: {
        fontSize: 45,
    }
})