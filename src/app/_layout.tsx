//arq de configuração das rotas/pags da aplicação

//Stack, nageação em pilha (encima da outra)
import {Stack} from "expo-router"
import {colors} from "@/styles/color"

 export default function Layout() {
    
    // mostrará um cabeçalho index/index no topo da pag

    //defino, separadamente cor de fundo
    const backgroundColors = colors.black[100]

    //screenOptions - modifica o layout do cabeçalho/ tela
    
    return <Stack 
                screenOptions={{
                    // some com o cabeçalho
                    headerShown: false,
                    
                    contentStyle: {backgroundColor: backgroundColors}
                }}/>
 }