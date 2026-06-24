import React from 'react';
import { FlatList } from 'react-native';
import EventoItem from './evento-item';

const eventos = [
  {
    id: '1',
    titulo: 'Pesca da Tainha',
    imagem:
      'https://oatlantico.com.br/wp-content/uploads/2023/08/Com-257-mil-tainhas-capturadas-em-Florianopolis-veja-praias-com-maiores-lancos-na-temporada-e1690896407302.jpg',
    descricao: 'A pesca da tainha será intensa no Pântano do Sul',
    local: 'Pântano do Sul, Florianópolis/SC',
    data: '30/Maio',
    valor: 99.99
  },
  {
    id: '2',
    titulo: 'Arrial do Senai',
    imagem: 'https://www.uema.br/wp-content/uploads/2017/07/arraial.jpg',
    descricao: 'Muita festa, quentão e pipoca',
    local: 'Distrito Industrial, São José/SCSC',
    data: '25/Junho',
    valor: 25.50
  },
  {
    id: '3',
    titulo: 'Arrial do Sesi',
    imagem:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgly5GHuAUwlyQLfx1XigcSilMZdN8Eilv_g&s',
    descricao: 'Muitos prêmios e diversão',
    local: 'Pagani, Palhoça/SC',
    data: '12/Junho',
    valor: 49.90
  }
];

export default function EventoLista() {
  return (
    <FlatList
      data={eventos}
      renderItem={({ item }) => (
        <EventoItem
          titulo={item.titulo}
          descricao={item.descricao}
          imagem={item.imagem}
          local={item.local}
          data={item.data}
          valor={item.valor}
        />
      )}
      keyExtractor={(item) => item.id}
    />
  );
}
