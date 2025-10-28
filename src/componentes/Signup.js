// instalura-ssr/src/componentes/Signup.js

import React, { Component } from 'react';
import SignupApi from '../client/logicas/SignupApi'; // Já deve estar correto
import { browserHistory } from 'react-router'; 

export default class Signup extends Component {
    constructor(props) {
        super(props);
        this.state = {
            login: '',
            senha: '',
            confirmacao: '', // Campo novo para validação cross-field
            urlPerfil: '',
            erros: [] // Para exibir mensagens de erro
        };
        // Bind dos métodos da classe
        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
    }
    
    // ====================================================================
    // 1. LÓGICA DE VALIDAÇÃO CROSS-FIELD (NOVO MÉTODO)
    // ====================================================================
    validaFormulario() {
        const { login, senha, confirmacao } = this.state;
        let erros = [];
        
        // Ponto de Revisão: Senha e Confirmação devem ser iguais
        if (senha !== confirmacao) {
            erros.push('A senha e a confirmação de senha não coincidem.');
        }

        // Ponto de Revisão: Login não pode ser igual à senha
        if (login === senha) {
            erros.push('O nome de usuário (login) não pode ser igual à senha.');
        }
        
        this.setState({ erros: erros });
        return erros.length === 0;
    }


    // ====================================================================
    // 2. LÓGICA DE SUBMISSÃO E INTEGRAÇÃO COM A API (MÉTODO REVISADO)
    // ====================================================================
    handleSubmit(event) {
        event.preventDefault();

        // 1. Executa a validação cross-field antes de chamar a API
        if (!this.validaFormulario()) {
            return; // Interrompe se houver erros de validação
        }

        const { login, senha, urlPerfil } = this.state;
        
        // 2. Chama a API
        SignupApi.cadastra(login, senha, urlPerfil)
            .then(result => {
                // Se a API retornar sucesso (201 Created)
                if (result.status === 201) {
                    // Ponto de Revisão: Redireciona para o login com mensagem de sucesso
                    browserHistory.push('/login?msg=Cadastro realizado com sucesso!'); 
                } else {
                    // Trata erros da API (como login já existente)
                    result.json.then(apiError => {
                         this.setState({ erros: [apiError.error] }); 
                    });
                }
            })
            .catch(error => {
                // Captura erro de conexão (ex: API fora do ar)
                this.setState({ erros: [error.message || 'Erro de conexão com o servidor.'] }); 
            });
    }
    
    // ... O seu método handleChange()
    handleChange(event) {
        this.setState({ [event.target.name]: event.target.value });
    }

    // ====================================================================
    // 3. RENDERIZAÇÃO (REVISADA PARA EXIBIR ERROS E USAR 'confirmacao')
    // ====================================================================
    render() {
        return (
            <div className="login-box">
                <h1 className="header-logo">Instalura</h1>
                
                {/* Exibição dos Erros */}
                {
                    this.state.erros.length > 0 &&
                    <div className="alert alert-danger">
                        {this.state.erros.map(erro => <p key={erro}>{erro}</p>)}
                    </div>
                }
                
                <form onSubmit={this.handleSubmit}>
                    <input 
                        type="text" 
                        name="login" 
                        placeholder="Login" 
                        value={this.state.login} 
                        onChange={this.handleChange} 
                        required // Ponto de Revisão: Garante campos obrigatórios (HTML5)
                    />
                    <input 
                        type="password" 
                        name="senha" 
                        placeholder="Senha" 
                        value={this.state.senha} 
                        onChange={this.handleChange} 
                        required 
                    />
                    <input 
                        type="password" 
                        name="confirmacao" // NOVO CAMPO
                        placeholder="Confirmação de Senha" 
                        value={this.state.confirmacao} 
                        onChange={this.handleChange} 
                        required 
                    />
                    <input 
                        type="url" 
                        name="urlPerfil" 
                        placeholder="URL da Foto de Perfil" 
                        value={this.state.urlPerfil} 
                        onChange={this.handleChange} 
                        // Ponto de Revisão: Validação de URL
                        pattern="https?://.+" 
                        title="A URL da foto de perfil deve começar com http:// ou https://"
                        required
                    />
                    <input type="submit" value="Cadastrar" />
                </form>
            </div>
        );
    }
}