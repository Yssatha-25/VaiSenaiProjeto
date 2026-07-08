import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { useRouter } from "expo-router";
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { criarEvento } from '../services/api-service';

dayjs.extend(customParseFormat);

export default function ModalScreen() {
  const router = useRouter();
  const [titulo, setTitulo] = useState('')
  const [tituloErro, setTituloErro] = useState('')
  const [descricao, setDescricao] = useState('')
  const [descricaoErro, setDescricaoErro] = useState('')
  const [local, setLocal] = useState('')
  const [localErro, setLocalErro] = useState('')
  const [data, setData] = useState('')
  const [dataErro, setDataErro] = useState('')
  const [valor, setValor] = useState('')
  const [valorErro, setValorErro] = useState('')
  const [imagem, setImagem] = useState('')
  const [imagemErro, setImagemErro] = useState('')
}

function validarFormulario(){
  var isCampoInvalido = false;

  if(titulo.length<3 || titulo.length>64){
    setTituloErro('Titulo deve ter entre 3 e 64 caracteres');
    isCampoInvalido = true;
  }

  if(descricao.length<3 || descricao>64){
    setDescricaoErro('Descriçao deve ter entre 3 e 64 caracteres')
  }
}