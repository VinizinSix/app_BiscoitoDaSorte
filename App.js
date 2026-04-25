import React, { useState } from 'react';
import { Image, Text, View, TouchableOpacity } from 'react-native';
import { estilos } from './styleSheet/estilos';

function App() {
  const ArrayFrases = [
    'Siga as boas pessoas e aprenda com elas',
    'O bom-senso vale mais do que muito conhecimento',
    'O riso é a maior distância entre duas pessoas',
    'Deixe de lado as preocupações e seja feliz',
    'Realize o óbvio, pense no improvável e conquiste o impossível',
    'Acredite em milagres, mas não dependa deles',
    'A maior barreira para o sucesso é o medo do fracasso'
  ];

  const [textoBotao, setTextoBotao] = useState('Quebrar o Biscoito...');
  const [imgBiscoito, setImgBiscoito] = useState(require('./img/sorte.jpg'));
  const [textoFrase, setTextoFrase] = useState('Alguma frase aqui...');

  function alteraStatusBiscoito() {
    if (textoBotao === 'Quebrar o Biscoito...') {
      // Lógica para sortear frase e abrir biscoito
      let numeroAleatorio = Math.floor(Math.random() * ArrayFrases.length);
      setTextoFrase('"' + ArrayFrases[numeroAleatorio] + '"');
      setImgBiscoito(require('./img/biscoitoAberto.png'));
      setTextoBotao('Nova Tentativa');
    } else {
      // Lógica para resetar o app
      setTextoFrase('Alguma frase aqui...');
      setImgBiscoito(require('./img/sorte.jpg'));
      setTextoBotao('Quebrar o Biscoito...');
    }
  }

  return (
    <View style={estilos.areaFundo}>
      <View style={estilos.areaTitulo}>
        <Text style={estilos.titulo}>App Biscoito da Sorte</Text>
      </View>

      <View style={estilos.areaImg}>
        <Image source={imgBiscoito} style={estilos.img} />
      </View>

      <View>
        <Text style={estilos.textoFrase}>{textoFrase}</Text>
        
        <TouchableOpacity style={estilos.botao} onPress={alteraStatusBiscoito}>
          <View style={estilos.areaBotao}>
            <Image 
              source={require('./img/biscoitoAberto.png')} 
              style={{ marginRight: 40, width: 40, height: 40 }} 
            />
            <Text style={estilos.textoBotao}>{textoBotao}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default App;