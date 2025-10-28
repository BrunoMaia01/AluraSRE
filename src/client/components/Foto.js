import React, { Component } from 'react';
import { connect } from 'react-redux';
import { TimelineApi } from '../logicas/TimelineApi'; // Importa a lógica da API

// Componentes internos (garanta que estes nomes de importação existam!)
import FotoHeader from './FotoHeader'; 
import FotoInfo from './FotoInfo';
import FotoAtualizacoes from './FotoAtualizacoes';


class Foto extends Component {
    render() {
        // A Foto e o método apagaFoto vêm das props do Redux
        const { foto, apagaFoto } = this.props;

        // Verifica se o usuário logado é o dono da foto para exibir o botão
        const logado = localStorage.getItem('logado');
        const isOwner = logado && logado === foto.loginUsuario; 

        return (
            <div className="foto">
                <FotoHeader foto={foto}/>
                
                {/* Botão de Exclusão (Visível apenas para o dono) */}
                {isOwner &&
                    <button 
                        onClick={() => apagaFoto(foto.id)} // Chama a action creator via props
                        style={{ float: 'right', cursor: 'pointer', color: 'red', border: 'none', background: 'none', marginRight: '10px' }}
                        title="Excluir este post"
                    >
                        &times; Excluir
                    </button>
                }

                <img alt="foto" className="foto-src" src={foto.url}/>
                <FotoInfo foto={foto} />
                <FotoAtualizacoes foto={foto} />
            </div>
        );
    }
}

// Ponto de Revisão 3.5: Configura-se corretamente o mapDispatchToProps
const mapDispatchToProps = (dispatch) => {
    return {
        // Mapeia a chamada da API (que é um thunk) para a prop 'apagaFoto'
        apagaFoto: (fotoId) => {
            dispatch(TimelineApi.apaga(fotoId));
        }
    };
}

// Conecta o componente ao Redux
export default connect(null, mapDispatchToProps)(Foto);